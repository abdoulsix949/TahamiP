import prisma from '../config/database';
import { Prisma } from '@prisma/client';

interface OnboardingData {
  step: number;
  data: any;
}

interface UpdateProfileData {
  firstName?: string;
  lastName?: string;
  phone?: string;
  photo?: string;
  country?: string;
  city?: string;
  languages?: string[];
  title?: string;
  bio?: string;
  yearsOfExperience?: number;
  specialties?: string[];
}

export class CoachService {
  async updateOnboarding(coachId: string, data: OnboardingData) {
    const coach = await prisma.coach.findUnique({
      where: { id: coachId },
    });

    if (!coach) {
      throw new Error('Coach non trouvé');
    }

    const currentData = (coach.onboardingData as any) || {};
    const updatedData = {
      ...currentData,
      [`step${data.step}`]: data.data,
    };

    const updatedCoach = await prisma.coach.update({
      where: { id: coachId },
      data: {
        onboardingStep: data.step,
        onboardingData: updatedData as Prisma.JsonObject,
      },
    });

    return updatedCoach;
  }

  async completeOnboarding(coachId: string) {
    const coach = await prisma.coach.findUnique({
      where: { id: coachId },
      include: {
        certifications: true,
        experiences: true,
        pricing: true,
      },
    });

    if (!coach) {
      throw new Error('Coach non trouvé');
    }

    const onboardingData = coach.onboardingData as any;

    // Mettre à jour le profil avec les données d'onboarding
    const updatedCoach = await prisma.coach.update({
      where: { id: coachId },
      data: {
        photo: onboardingData?.step1?.photo,
        country: onboardingData?.step1?.country,
        city: onboardingData?.step1?.city,
        languages: onboardingData?.step1?.languages,
        title: onboardingData?.step2?.title,
        bio: onboardingData?.step2?.bio,
        yearsOfExperience: onboardingData?.step2?.yearsOfExperience,
        specialties: onboardingData?.step2?.specialties,
        status: 'ACTIVE',
        onboardingStep: 7,
      },
    });

    // Créer les certifications si nécessaire
    if (onboardingData?.step3?.certifications) {
      for (const cert of onboardingData.step3.certifications) {
        await prisma.certification.create({
          data: {
            ...cert,
            coachId,
          },
        });
      }
    }

    // Créer les expériences si nécessaire
    if (onboardingData?.step4?.experiences) {
      for (const exp of onboardingData.step4.experiences) {
        await prisma.experience.create({
          data: {
            ...exp,
            coachId,
          },
        });
      }
    }

    // Créer le pricing si nécessaire
    if (onboardingData?.step5?.pricing && !coach.pricing) {
      await prisma.pricing.create({
        data: {
          ...onboardingData.step5.pricing,
          coachId,
        },
      });
    }

    // Créer les disponibilités si nécessaire
    if (onboardingData?.step5?.availability) {
      for (const slot of onboardingData.step5.availability) {
        await prisma.availability.create({
          data: {
            ...slot,
            coachId,
          },
        });
      }
    }

    return updatedCoach;
  }

  async updateProfile(coachId: string, data: UpdateProfileData) {
    const updatedCoach = await prisma.coach.update({
      where: { id: coachId },
      data,
      select: {
        id: true,
        email: true,
        firstName: true,
        lastName: true,
        phone: true,
        photo: true,
        country: true,
        city: true,
        languages: true,
        title: true,
        bio: true,
        yearsOfExperience: true,
        specialties: true,
        status: true,
        createdAt: true,
        updatedAt: true,
      },
    });

    return updatedCoach;
  }

  async getDashboardStats(coachId: string) {
    const now = new Date();
    const firstDayOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const firstDayOfLastMonth = new Date(now.getFullYear(), now.getMonth() - 1, 1);
    const lastDayOfLastMonth = new Date(now.getFullYear(), now.getMonth(), 0);

    // Revenus du mois en cours
    const currentMonthPayments = await prisma.payment.aggregate({
      where: {
        coachee: {
          coachId,
        },
        status: 'COMPLETED',
        createdAt: {
          gte: firstDayOfMonth,
        },
      },
      _sum: {
        amount: true,
      },
    });

    // Revenus du mois précédent
    const lastMonthPayments = await prisma.payment.aggregate({
      where: {
        coachee: {
          coachId,
        },
        status: 'COMPLETED',
        createdAt: {
          gte: firstDayOfLastMonth,
          lte: lastDayOfLastMonth,
        },
      },
      _sum: {
        amount: true,
      },
    });

    const currentRevenue = currentMonthPayments._sum.amount || 0;
    const lastRevenue = lastMonthPayments._sum.amount || 0;
    const revenueChange = lastRevenue > 0
      ? ((currentRevenue - lastRevenue) / lastRevenue) * 100
      : 0;

    // Sessions
    const currentMonthSessions = await prisma.session.count({
      where: {
        coachId,
        scheduledAt: {
          gte: firstDayOfMonth,
        },
      },
    });

    const lastMonthSessions = await prisma.session.count({
      where: {
        coachId,
        scheduledAt: {
          gte: firstDayOfLastMonth,
          lte: lastDayOfLastMonth,
        },
      },
    });

    const sessionChange = lastMonthSessions > 0
      ? ((currentMonthSessions - lastMonthSessions) / lastMonthSessions) * 100
      : 0;

    const confirmedSessions = await prisma.session.count({
      where: {
        coachId,
        status: 'CONFIRMED',
        scheduledAt: {
          gte: firstDayOfMonth,
        },
      },
    });

    const pendingSessions = await prisma.session.count({
      where: {
        coachId,
        status: 'SCHEDULED',
        scheduledAt: {
          gte: firstDayOfMonth,
        },
      },
    });

    const completedSessions = await prisma.session.count({
      where: {
        coachId,
        status: 'COMPLETED',
        scheduledAt: {
          gte: firstDayOfMonth,
        },
      },
    });

    // Coachés actifs
    const activeCoachees = await prisma.coachee.count({
      where: {
        coachId,
        status: 'ACTIVE',
      },
    });

    const newCoachees = await prisma.coachee.count({
      where: {
        coachId,
        createdAt: {
          gte: firstDayOfMonth,
        },
      },
    });

    // Satisfaction
    const reviews = await prisma.review.aggregate({
      where: {
        coachId,
      },
      _avg: {
        rating: true,
      },
      _count: {
        rating: true,
      },
    });

    const lastMonthReviews = await prisma.review.aggregate({
      where: {
        coachId,
        createdAt: {
          gte: firstDayOfLastMonth,
          lte: lastDayOfLastMonth,
        },
      },
      _avg: {
        rating: true,
      },
    });

    const averageRating = reviews._avg.rating || 0;
    const lastAverageRating = lastMonthReviews._avg.rating || 0;
    const ratingChange = lastAverageRating > 0
      ? ((averageRating - lastAverageRating) / lastAverageRating) * 100
      : 0;

    // Sessions du jour
    const todayStart = new Date(now.setHours(0, 0, 0, 0));
    const todayEnd = new Date(now.setHours(23, 59, 59, 999));

    const todaySessions = await prisma.session.findMany({
      where: {
        coachId,
        scheduledAt: {
          gte: todayStart,
          lte: todayEnd,
        },
      },
      include: {
        coachee: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            photo: true,
          },
        },
      },
      orderBy: {
        scheduledAt: 'asc',
      },
    });

    return {
      revenue: {
        current: currentRevenue,
        previous: lastRevenue,
        change: Math.round(revenueChange * 100) / 100,
      },
      sessions: {
        total: currentMonthSessions,
        confirmed: confirmedSessions,
        pending: pendingSessions,
        completed: completedSessions,
        change: Math.round(sessionChange * 100) / 100,
      },
      coachees: {
        active: activeCoachees,
        new: newCoachees,
        retention: 0, // À calculer selon la logique métier
      },
      satisfaction: {
        average: Math.round(averageRating * 10) / 10,
        count: reviews._count.rating,
        change: Math.round(ratingChange * 100) / 100,
      },
      todaySessions,
    };
  }

  async getCertifications(coachId: string) {
    return prisma.certification.findMany({
      where: { coachId },
      orderBy: { dateObtained: 'desc' },
    });
  }

  async addCertification(coachId: string, data: any) {
    return prisma.certification.create({
      data: {
        ...data,
        coachId,
      },
    });
  }

  async deleteCertification(certId: string, coachId: string) {
    const cert = await prisma.certification.findFirst({
      where: { id: certId, coachId },
    });

    if (!cert) {
      throw new Error('Certification non trouvée');
    }

    return prisma.certification.delete({
      where: { id: certId },
    });
  }

  async getExperiences(coachId: string) {
    return prisma.experience.findMany({
      where: { coachId },
      orderBy: { startDate: 'desc' },
    });
  }

  async addExperience(coachId: string, data: any) {
    return prisma.experience.create({
      data: {
        ...data,
        coachId,
      },
    });
  }

  async deleteExperience(expId: string, coachId: string) {
    const exp = await prisma.experience.findFirst({
      where: { id: expId, coachId },
    });

    if (!exp) {
      throw new Error('Expérience non trouvée');
    }

    return prisma.experience.delete({
      where: { id: expId },
    });
  }

  async getPricing(coachId: string) {
    return prisma.pricing.findUnique({
      where: { coachId },
    });
  }

  async updatePricing(coachId: string, data: any) {
    const existing = await prisma.pricing.findUnique({
      where: { coachId },
    });

    if (existing) {
      return prisma.pricing.update({
        where: { coachId },
        data,
      });
    }

    return prisma.pricing.create({
      data: {
        ...data,
        coachId,
      },
    });
  }

  async getAvailability(coachId: string) {
    return prisma.availability.findMany({
      where: { coachId },
      orderBy: [{ dayOfWeek: 'asc' }, { startTime: 'asc' }],
    });
  }

  async addAvailability(coachId: string, data: any) {
    return prisma.availability.create({
      data: {
        ...data,
        coachId,
      },
    });
  }

  async deleteAvailability(availId: string, coachId: string) {
    const avail = await prisma.availability.findFirst({
      where: { id: availId, coachId },
    });

    if (!avail) {
      throw new Error('Disponibilité non trouvée');
    }

    return prisma.availability.delete({
      where: { id: availId },
    });
  }
}
