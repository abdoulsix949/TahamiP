import { Response } from 'express';
import { CoacheeService } from '../services/coachee.service';
import { successResponse, errorResponse } from '../utils/response';
import { AuthRequest } from '../types';

const coacheeService = new CoacheeService();

export class CoacheeController {
  async getAll(req: AuthRequest, res: Response): Promise<Response> {
    try {
      if (!req.coach) {
        return errorResponse(res, 'Non autorisé', 401);
      }

      const filters = {
        status: req.query.status as string,
        search: req.query.search as string,
        sortBy: req.query.sortBy as any,
      };

      const coachees = await coacheeService.getAll(req.coach.id, filters);

      return successResponse(res, coachees);
    } catch (error: any) {
      return errorResponse(res, error.message, 400);
    }
  }

  async getById(req: AuthRequest, res: Response): Promise<Response> {
    try {
      if (!req.coach) {
        return errorResponse(res, 'Non autorisé', 401);
      }

      const coachee = await coacheeService.getById(
        req.params.id,
        req.coach.id
      );

      return successResponse(res, coachee);
    } catch (error: any) {
      return errorResponse(res, error.message, 404);
    }
  }

  async create(req: AuthRequest, res: Response): Promise<Response> {
    try {
      if (!req.coach) {
        return errorResponse(res, 'Non autorisé', 401);
      }

      const coachee = await coacheeService.create(req.coach.id, req.body);

      return successResponse(
        res,
        coachee,
        'Coaché créé avec succès',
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

      const coachee = await coacheeService.update(
        req.params.id,
        req.coach.id,
        req.body
      );

      return successResponse(res, coachee, 'Coaché mis à jour avec succès');
    } catch (error: any) {
      return errorResponse(res, error.message, 400);
    }
  }

  async delete(req: AuthRequest, res: Response): Promise<Response> {
    try {
      if (!req.coach) {
        return errorResponse(res, 'Non autorisé', 401);
      }

      await coacheeService.delete(req.params.id, req.coach.id);

      return successResponse(res, null, 'Coaché supprimé avec succès');
    } catch (error: any) {
      return errorResponse(res, error.message, 400);
    }
  }

  async getStats(req: AuthRequest, res: Response): Promise<Response> {
    try {
      if (!req.coach) {
        return errorResponse(res, 'Non autorisé', 401);
      }

      const stats = await coacheeService.getStats(
        req.params.id,
        req.coach.id
      );

      return successResponse(res, stats);
    } catch (error: any) {
      return errorResponse(res, error.message, 400);
    }
  }
}
