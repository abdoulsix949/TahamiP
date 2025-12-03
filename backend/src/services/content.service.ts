import prisma from '../config/database';

interface CreateContentData {
  type: 'DOCUMENT' | 'VIDEO' | 'AUDIO' | 'ARTICLE' | 'EXERCISE';
  title: string;
  description: string;
  detailedDescription?: string;
  coverImage?: string;
  content?: string;
  duration?: number;
  pages?: number;
  categories?: string[];
  tags?: string[];
  level?: 'BEGINNER' | 'INTERMEDIATE' | 'ADVANCED' | 'ALL';
  language?: string;
  accessType?: 'FREE' | 'PAID' | 'PREMIUM' | 'PRIVATE';
  price?: number;
  metaTitle?: string;
  metaDescription?: string;
  slug?: string;
  allowComments?: boolean;
  allowRatings?: boolean;
  allowSharing?: boolean;
}

export class ContentService {
  generateSlug(title: string): string {
    return title
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^\w\s-]/g, '')
      .replace(/\s+/g, '-')
      .replace(/--+/g, '-')
      .trim();
  }

  async getAll(coachId: string, filters?: any) {
    const where: any = { coachId };

    if (filters?.type) {
      where.type = filters.type;
    }

    if (filters?.status) {
      where.status = filters.status;
    }

    if (filters?.accessType) {
      where.accessType = filters.accessType;
    }

    if (filters?.level) {
      where.level = filters.level;
    }

    if (filters?.search) {
      where.OR = [
        { title: { contains: filters.search, mode: 'insensitive' } },
        { description: { contains: filters.search, mode: 'insensitive' } },
        { tags: { has: filters.search } },
      ];
    }

    if (filters?.category) {
      where.categories = { has: filters.category };
    }

    const contents = await prisma.content.findMany({
      where,
      orderBy: filters?.sortBy || { createdAt: 'desc' },
    });

    return contents;
  }

  async getById(contentId: string, coachId: string) {
    const content = await prisma.content.findFirst({
      where: {
        id: contentId,
        coachId,
      },
      include: {
        comments: {
          orderBy: {
            createdAt: 'desc',
          },
        },
        ratings: true,
      },
    });

    if (!content) {
      throw new Error('Contenu non trouvé');
    }

    return content;
  }

  async create(coachId: string, data: CreateContentData) {
    const slug = data.slug || this.generateSlug(data.title);

    const existingSlug = await prisma.content.findUnique({
      where: { slug },
    });

    if (existingSlug) {
      throw new Error('Ce slug existe déjà. Veuillez en choisir un autre.');
    }

    const content = await prisma.content.create({
      data: {
        ...data,
        slug,
        coachId,
        status: 'DRAFT',
      },
    });

    return content;
  }

  async update(contentId: string, coachId: string, data: any) {
    const content = await prisma.content.findFirst({
      where: {
        id: contentId,
        coachId,
      },
    });

    if (!content) {
      throw new Error('Contenu non trouvé');
    }

    if (data.slug && data.slug !== content.slug) {
      const existingSlug = await prisma.content.findUnique({
        where: { slug: data.slug },
      });

      if (existingSlug) {
        throw new Error('Ce slug existe déjà. Veuillez en choisir un autre.');
      }
    }

    const updatedContent = await prisma.content.update({
      where: { id: contentId },
      data,
    });

    return updatedContent;
  }

  async delete(contentId: string, coachId: string) {
    const content = await prisma.content.findFirst({
      where: {
        id: contentId,
        coachId,
      },
    });

    if (!content) {
      throw new Error('Contenu non trouvé');
    }

    await prisma.content.delete({
      where: { id: contentId },
    });
  }

  async publish(contentId: string, coachId: string) {
    const content = await prisma.content.findFirst({
      where: {
        id: contentId,
        coachId,
      },
    });

    if (!content) {
      throw new Error('Contenu non trouvé');
    }

    const publishedContent = await prisma.content.update({
      where: { id: contentId },
      data: {
        status: 'PUBLISHED',
        publishedAt: new Date(),
      },
    });

    return publishedContent;
  }

  async incrementViews(contentId: string) {
    await prisma.content.update({
      where: { id: contentId },
      data: {
        views: {
          increment: 1,
        },
      },
    });
  }

  async incrementDownloads(contentId: string) {
    await prisma.content.update({
      where: { id: contentId },
      data: {
        downloads: {
          increment: 1,
        },
      },
    });
  }
}
