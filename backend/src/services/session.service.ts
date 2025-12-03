import prisma from '../config/database';

interface CreateSessionData {
  coacheeId: string;
  scheduledAt: Date;
  duration: number;
  type: 'DISCOVERY' | 'INDIVIDUAL' | 'FOLLOWUP' | 'EVALUATION' | 'GROUP';
  modality: 'VIDEO' | 'PHONE' | 'IN_PERSON';
  meetingLink?: string;
  location?: string;
  objectives?: string[];
  preparationNotes?: string;
}

interface UpdateSessionData {
  scheduledAt?: Date;
  duration?: number;
  type?: 'DISCOVERY' | 'INDIVIDUAL' | 'FOLLOWUP' | 'EVALUATION' | 'GROUP';
  modality?: 'VIDEO' | 'PHONE' | 'IN_PERSON';
  status?: 'SCHEDULED' | 'CONFIRMED' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED' | 'NO_SHOW';
  meetingLink?: string;
  location?: string;
  objectives?: string[];
  preparationNotes?: string;
  sessionNotes?: string;
  summary?: string;
  actions?: any;
  rating?: number;
}

export class SessionService {
  async getAll(coachId: string, filters?: any) {
    const where: any = { coachId };

    if (filters?.status) {
      where.status = filters.status;
    }

    if (filters?.coacheeId) {
      where.coacheeId = filters.coacheeId;
    }

    if (filters?.type) {
      where.type = filters.type;
    }

    if (filters?.startDate && filters?.endDate) {
      where.scheduledAt = {
        gte: new Date(filters.startDate),
        lte: new Date(filters.endDate),
      };
    }

    const sessions = await prisma.session.findMany({
      where,
      include: {
        coachee: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            photo: true,
            email: true,
          },
        },
      },
      orderBy: {
        scheduledAt: filters?.sortOrder || 'desc',
      },
    });

    return sessions;
  }

  async getById(sessionId: string, coachId: string) {
    const session = await prisma.session.findFirst({
      where: {
        id: sessionId,
        coachId,
      },
      include: {
        coachee: true,
      },
    });

    if (!session) {
      throw new Error('Session non trouvée');
    }

    return session;
  }

  async create(coachId: string, data: CreateSessionData) {
    // Vérifier que le coaché appartient au coach
    const coachee = await prisma.coachee.findFirst({
      where: {
        id: data.coacheeId,
        coachId,
      },
    });

    if (!coachee) {
      throw new Error('Coaché non trouvé');
    }

    const session = await prisma.session.create({
      data: {
        ...data,
        coachId,
        status: 'SCHEDULED',
      },
      include: {
        coachee: true,
      },
    });

    return session;
  }

  async update(sessionId: string, coachId: string, data: UpdateSessionData) {
    const session = await prisma.session.findFirst({
      where: {
        id: sessionId,
        coachId,
      },
    });

    if (!session) {
      throw new Error('Session non trouvée');
    }

    const updatedSession = await prisma.session.update({
      where: { id: sessionId },
      data,
      include: {
        coachee: true,
      },
    });

    return updatedSession;
  }

  async delete(sessionId: string, coachId: string) {
    const session = await prisma.session.findFirst({
      where: {
        id: sessionId,
        coachId,
      },
    });

    if (!session) {
      throw new Error('Session non trouvée');
    }

    await prisma.session.delete({
      where: { id: sessionId },
    });
  }

  async getCalendar(coachId: string, startDate: Date, endDate: Date) {
    const sessions = await prisma.session.findMany({
      where: {
        coachId,
        scheduledAt: {
          gte: startDate,
          lte: endDate,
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

    return sessions;
  }
}
