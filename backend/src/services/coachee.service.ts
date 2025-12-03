import prisma from '../config/database';

interface CreateCoacheeData {
  email: string;
  firstName: string;
  lastName: string;
  phone?: string;
  photo?: string;
  age?: number;
  profession?: string;
  country?: string;
  city?: string;
  goals?: string[];
}

interface UpdateCoacheeData {
  firstName?: string;
  lastName?: string;
  phone?: string;
  photo?: string;
  age?: number;
  profession?: string;
  country?: string;
  city?: string;
  goals?: string[];
  status?: 'ACTIVE' | 'INACTIVE' | 'PAUSED' | 'NEW';
}

export class CoacheeService {
  async getAll(coachId: string, filters?: any) {
    const where: any = { coachId };

    if (filters?.status) {
      where.status = filters.status;
    }

    if (filters?.search) {
      where.OR = [
        { firstName: { contains: filters.search, mode: 'insensitive' } },
        { lastName: { contains: filters.search, mode: 'insensitive' } },
        { email: { contains: filters.search, mode: 'insensitive' } },
      ];
    }

    const coachees = await prisma.coachee.findMany({
      where,
      include: {
        sessions: {
          where: {
            scheduledAt: {
              gte: new Date(),
            },
          },
          orderBy: {
            scheduledAt: 'asc',
          },
          take: 1,
        },
        programs: {
          include: {
            program: true,
          },
        },
        _count: {
          select: {
            sessions: true,
          },
        },
      },
      orderBy: filters?.sortBy || { createdAt: 'desc' },
    });

    return coachees;
  }

  async getById(coacheeId: string, coachId: string) {
    const coachee = await prisma.coachee.findFirst({
      where: {
        id: coacheeId,
        coachId,
      },
      include: {
        sessions: {
          orderBy: {
            scheduledAt: 'desc',
          },
        },
        programs: {
          include: {
            program: {
              include: {
                steps: true,
                contents: {
                  include: {
                    content: true,
                  },
                },
              },
            },
          },
        },
        documents: {
          orderBy: {
            createdAt: 'desc',
          },
        },
        payments: {
          orderBy: {
            createdAt: 'desc',
          },
        },
        reviews: {
          orderBy: {
            createdAt: 'desc',
          },
        },
      },
    });

    if (!coachee) {
      throw new Error('Coaché non trouvé');
    }

    return coachee;
  }

  async create(coachId: string, data: CreateCoacheeData) {
    const existingCoachee = await prisma.coachee.findFirst({
      where: {
        email: data.email,
        coachId,
      },
    });

    if (existingCoachee) {
      throw new Error('Un coaché avec cet email existe déjà');
    }

    const coachee = await prisma.coachee.create({
      data: {
        ...data,
        coachId,
        status: 'NEW',
      },
    });

    return coachee;
  }

  async update(coacheeId: string, coachId: string, data: UpdateCoacheeData) {
    const coachee = await prisma.coachee.findFirst({
      where: {
        id: coacheeId,
        coachId,
      },
    });

    if (!coachee) {
      throw new Error('Coaché non trouvé');
    }

    const updatedCoachee = await prisma.coachee.update({
      where: { id: coacheeId },
      data,
    });

    return updatedCoachee;
  }

  async delete(coacheeId: string, coachId: string) {
    const coachee = await prisma.coachee.findFirst({
      where: {
        id: coacheeId,
        coachId,
      },
    });

    if (!coachee) {
      throw new Error('Coaché non trouvé');
    }

    await prisma.coachee.delete({
      where: { id: coacheeId },
    });
  }

  async getStats(coacheeId: string, coachId: string) {
    const coachee = await prisma.coachee.findFirst({
      where: {
        id: coacheeId,
        coachId,
      },
    });

    if (!coachee) {
      throw new Error('Coaché non trouvé');
    }

    const totalSessions = await prisma.session.count({
      where: {
        coacheeId,
        coachId,
      },
    });

    const completedSessions = await prisma.session.count({
      where: {
        coacheeId,
        coachId,
        status: 'COMPLETED',
      },
    });

    const noShowSessions = await prisma.session.count({
      where: {
        coacheeId,
        coachId,
        status: 'NO_SHOW',
      },
    });

    const attendanceRate = totalSessions > 0
      ? ((completedSessions / totalSessions) * 100).toFixed(2)
      : 0;

    const averageRating = await prisma.review.aggregate({
      where: {
        coacheeId,
        coachId,
      },
      _avg: {
        rating: true,
      },
    });

    return {
      totalSessions,
      completedSessions,
      noShowSessions,
      attendanceRate: parseFloat(attendanceRate as string),
      averageRating: averageRating._avg.rating || 0,
    };
  }
}
