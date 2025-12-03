import { Response } from 'express';
import { CoachService } from '../services/coach.service';
import { successResponse, errorResponse } from '../utils/response';
import { AuthRequest } from '../types';

const coachService = new CoachService();

export class CoachController {
  async updateOnboarding(req: AuthRequest, res: Response): Promise<Response> {
    try {
      if (!req.coach) {
        return errorResponse(res, 'Non autorisé', 401);
      }

      const { step, data } = req.body;

      const result = await coachService.updateOnboarding(req.coach.id, {
        step,
        data,
      });

      return successResponse(res, result, 'Étape d\'onboarding sauvegardée');
    } catch (error: any) {
      return errorResponse(res, error.message, 400);
    }
  }

  async completeOnboarding(req: AuthRequest, res: Response): Promise<Response> {
    try {
      if (!req.coach) {
        return errorResponse(res, 'Non autorisé', 401);
      }

      const result = await coachService.completeOnboarding(req.coach.id);

      return successResponse(
        res,
        result,
        'Onboarding complété avec succès. Bienvenue sur Tahami !'
      );
    } catch (error: any) {
      return errorResponse(res, error.message, 400);
    }
  }

  async updateProfile(req: AuthRequest, res: Response): Promise<Response> {
    try {
      if (!req.coach) {
        return errorResponse(res, 'Non autorisé', 401);
      }

      const result = await coachService.updateProfile(req.coach.id, req.body);

      return successResponse(res, result, 'Profil mis à jour avec succès');
    } catch (error: any) {
      return errorResponse(res, error.message, 400);
    }
  }

  async getDashboardStats(req: AuthRequest, res: Response): Promise<Response> {
    try {
      if (!req.coach) {
        return errorResponse(res, 'Non autorisé', 401);
      }

      const stats = await coachService.getDashboardStats(req.coach.id);

      return successResponse(res, stats);
    } catch (error: any) {
      return errorResponse(res, error.message, 400);
    }
  }

  async getCertifications(req: AuthRequest, res: Response): Promise<Response> {
    try {
      if (!req.coach) {
        return errorResponse(res, 'Non autorisé', 401);
      }

      const certifications = await coachService.getCertifications(req.coach.id);

      return successResponse(res, certifications);
    } catch (error: any) {
      return errorResponse(res, error.message, 400);
    }
  }

  async addCertification(req: AuthRequest, res: Response): Promise<Response> {
    try {
      if (!req.coach) {
        return errorResponse(res, 'Non autorisé', 401);
      }

      const certification = await coachService.addCertification(
        req.coach.id,
        req.body
      );

      return successResponse(
        res,
        certification,
        'Certification ajoutée avec succès',
        201
      );
    } catch (error: any) {
      return errorResponse(res, error.message, 400);
    }
  }

  async deleteCertification(req: AuthRequest, res: Response): Promise<Response> {
    try {
      if (!req.coach) {
        return errorResponse(res, 'Non autorisé', 401);
      }

      await coachService.deleteCertification(req.params.id, req.coach.id);

      return successResponse(res, null, 'Certification supprimée avec succès');
    } catch (error: any) {
      return errorResponse(res, error.message, 400);
    }
  }

  async getExperiences(req: AuthRequest, res: Response): Promise<Response> {
    try {
      if (!req.coach) {
        return errorResponse(res, 'Non autorisé', 401);
      }

      const experiences = await coachService.getExperiences(req.coach.id);

      return successResponse(res, experiences);
    } catch (error: any) {
      return errorResponse(res, error.message, 400);
    }
  }

  async addExperience(req: AuthRequest, res: Response): Promise<Response> {
    try {
      if (!req.coach) {
        return errorResponse(res, 'Non autorisé', 401);
      }

      const experience = await coachService.addExperience(req.coach.id, req.body);

      return successResponse(
        res,
        experience,
        'Expérience ajoutée avec succès',
        201
      );
    } catch (error: any) {
      return errorResponse(res, error.message, 400);
    }
  }

  async deleteExperience(req: AuthRequest, res: Response): Promise<Response> {
    try {
      if (!req.coach) {
        return errorResponse(res, 'Non autorisé', 401);
      }

      await coachService.deleteExperience(req.params.id, req.coach.id);

      return successResponse(res, null, 'Expérience supprimée avec succès');
    } catch (error: any) {
      return errorResponse(res, error.message, 400);
    }
  }

  async getPricing(req: AuthRequest, res: Response): Promise<Response> {
    try {
      if (!req.coach) {
        return errorResponse(res, 'Non autorisé', 401);
      }

      const pricing = await coachService.getPricing(req.coach.id);

      return successResponse(res, pricing);
    } catch (error: any) {
      return errorResponse(res, error.message, 400);
    }
  }

  async updatePricing(req: AuthRequest, res: Response): Promise<Response> {
    try {
      if (!req.coach) {
        return errorResponse(res, 'Non autorisé', 401);
      }

      const pricing = await coachService.updatePricing(req.coach.id, req.body);

      return successResponse(res, pricing, 'Tarifs mis à jour avec succès');
    } catch (error: any) {
      return errorResponse(res, error.message, 400);
    }
  }

  async getAvailability(req: AuthRequest, res: Response): Promise<Response> {
    try {
      if (!req.coach) {
        return errorResponse(res, 'Non autorisé', 401);
      }

      const availability = await coachService.getAvailability(req.coach.id);

      return successResponse(res, availability);
    } catch (error: any) {
      return errorResponse(res, error.message, 400);
    }
  }

  async addAvailability(req: AuthRequest, res: Response): Promise<Response> {
    try {
      if (!req.coach) {
        return errorResponse(res, 'Non autorisé', 401);
      }

      const availability = await coachService.addAvailability(
        req.coach.id,
        req.body
      );

      return successResponse(
        res,
        availability,
        'Disponibilité ajoutée avec succès',
        201
      );
    } catch (error: any) {
      return errorResponse(res, error.message, 400);
    }
  }

  async deleteAvailability(req: AuthRequest, res: Response): Promise<Response> {
    try {
      if (!req.coach) {
        return errorResponse(res, 'Non autorisé', 401);
      }

      await coachService.deleteAvailability(req.params.id, req.coach.id);

      return successResponse(res, null, 'Disponibilité supprimée avec succès');
    } catch (error: any) {
      return errorResponse(res, error.message, 400);
    }
  }
}
