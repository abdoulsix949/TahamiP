import { Response } from 'express';
import { ContentService } from '../services/content.service';
import { successResponse, errorResponse } from '../utils/response';
import { AuthRequest } from '../types';

const contentService = new ContentService();

export class ContentController {
  async getAll(req: AuthRequest, res: Response): Promise<Response> {
    try {
      if (!req.coach) {
        return errorResponse(res, 'Non autorisé', 401);
      }

      const filters = {
        type: req.query.type as string,
        status: req.query.status as string,
        accessType: req.query.accessType as string,
        level: req.query.level as string,
        search: req.query.search as string,
        category: req.query.category as string,
        sortBy: req.query.sortBy as any,
      };

      const contents = await contentService.getAll(req.coach.id, filters);

      return successResponse(res, contents);
    } catch (error: any) {
      return errorResponse(res, error.message, 400);
    }
  }

  async getById(req: AuthRequest, res: Response): Promise<Response> {
    try {
      if (!req.coach) {
        return errorResponse(res, 'Non autorisé', 401);
      }

      const content = await contentService.getById(
        req.params.id,
        req.coach.id
      );

      return successResponse(res, content);
    } catch (error: any) {
      return errorResponse(res, error.message, 404);
    }
  }

  async create(req: AuthRequest, res: Response): Promise<Response> {
    try {
      if (!req.coach) {
        return errorResponse(res, 'Non autorisé', 401);
      }

      const content = await contentService.create(req.coach.id, req.body);

      return successResponse(
        res,
        content,
        'Contenu créé avec succès',
        201
      );
    } catch (error: any) {
      return errorResponse(res, error.message, 400);
    }
  }

  async update(req: AuthRequest, res: Response): Promise<Response> {
    try {
      if (!req.coach) {
        return errorResponse(res, 'Non autorisé', 401);
      }

      const content = await contentService.update(
        req.params.id,
        req.coach.id,
        req.body
      );

      return successResponse(res, content, 'Contenu mis à jour avec succès');
    } catch (error: any) {
      return errorResponse(res, error.message, 400);
    }
  }

  async delete(req: AuthRequest, res: Response): Promise<Response> {
    try {
      if (!req.coach) {
        return errorResponse(res, 'Non autorisé', 401);
      }

      await contentService.delete(req.params.id, req.coach.id);

      return successResponse(res, null, 'Contenu supprimé avec succès');
    } catch (error: any) {
      return errorResponse(res, error.message, 400);
    }
  }

  async publish(req: AuthRequest, res: Response): Promise<Response> {
    try {
      if (!req.coach) {
        return errorResponse(res, 'Non autorisé', 401);
      }

      const content = await contentService.publish(
        req.params.id,
        req.coach.id
      );

      return successResponse(res, content, 'Contenu publié avec succès');
    } catch (error: any) {
      return errorResponse(res, error.message, 400);
    }
  }

  async incrementViews(req: AuthRequest, res: Response): Promise<Response> {
    try {
      await contentService.incrementViews(req.params.id);

      return successResponse(res, null, 'Vues incrémentées');
    } catch (error: any) {
      return errorResponse(res, error.message, 400);
    }
  }

  async incrementDownloads(req: AuthRequest, res: Response): Promise<Response> {
    try {
      await contentService.incrementDownloads(req.params.id);

      return successResponse(res, null, 'Téléchargements incrémentés');
    } catch (error: any) {
      return errorResponse(res, error.message, 400);
    }
  }
}
