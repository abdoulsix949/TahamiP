import { Response } from 'express';
import { SessionService } from '../services/session.service';
import { successResponse, errorResponse } from '../utils/response';
import { AuthRequest } from '../types';

const sessionService = new SessionService();

export class SessionController {
  async getAll(req: AuthRequest, res: Response): Promise<Response> {
    try {
      if (!req.coach) {
        return errorResponse(res, 'Non autorisé', 401);
      }

      const filters = {
        status: req.query.status as string,
        coacheeId: req.query.coacheeId as string,
        type: req.query.type as string,
        startDate: req.query.startDate as string,
        endDate: req.query.endDate as string,
        sortOrder: req.query.sortOrder as 'asc' | 'desc',
      };

      const sessions = await sessionService.getAll(req.coach.id, filters);

      return successResponse(res, sessions);
    } catch (error: any) {
      return errorResponse(res, error.message, 400);
    }
  }

  async getById(req: AuthRequest, res: Response): Promise<Response> {
    try {
      if (!req.coach) {
        return errorResponse(res, 'Non autorisé', 401);
      }

      const session = await sessionService.getById(
        req.params.id,
        req.coach.id
      );

      return successResponse(res, session);
    } catch (error: any) {
      return errorResponse(res, error.message, 404);
    }
  }

  async create(req: AuthRequest, res: Response): Promise<Response> {
    try {
      if (!req.coach) {
        return errorResponse(res, 'Non autorisé', 401);
      }

      const session = await sessionService.create(req.coach.id, req.body);

      return successResponse(
        res,
        session,
        'Session créée avec succès',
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

      const session = await sessionService.update(
        req.params.id,
        req.coach.id,
        req.body
      );

      return successResponse(res, session, 'Session mise à jour avec succès');
    } catch (error: any) {
      return errorResponse(res, error.message, 400);
    }
  }

  async delete(req: AuthRequest, res: Response): Promise<Response> {
    try {
      if (!req.coach) {
        return errorResponse(res, 'Non autorisé', 401);
      }

      await sessionService.delete(req.params.id, req.coach.id);

      return successResponse(res, null, 'Session supprimée avec succès');
    } catch (error: any) {
      return errorResponse(res, error.message, 400);
    }
  }

  async getCalendar(req: AuthRequest, res: Response): Promise<Response> {
    try {
      if (!req.coach) {
        return errorResponse(res, 'Non autorisé', 401);
      }

      const { startDate, endDate } = req.query;

      if (!startDate || !endDate) {
        return errorResponse(
          res,
          'Les dates de début et de fin sont requises',
          400
        );
      }

      const sessions = await sessionService.getCalendar(
        req.coach.id,
        new Date(startDate as string),
        new Date(endDate as string)
      );

      return successResponse(res, sessions);
    } catch (error: any) {
      return errorResponse(res, error.message, 400);
    }
  }
}
