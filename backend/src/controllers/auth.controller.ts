import { Request, Response } from 'express';
import { AuthService } from '../services/auth.service';
import { successResponse, errorResponse } from '../utils/response';
import { AuthRequest } from '../types';

const authService = new AuthService();

export class AuthController {
  async register(req: Request, res: Response): Promise<Response> {
    try {
      const { email, password, firstName, lastName, phone } = req.body;

      const result = await authService.register({
        email,
        password,
        firstName,
        lastName,
        phone,
      });

      return successResponse(
        res,
        result,
        'Inscription réussie. Veuillez compléter votre profil.',
        201
      );
    } catch (error: any) {
      return errorResponse(res, error.message, 400);
    }
  }

  async login(req: Request, res: Response): Promise<Response> {
    try {
      const { email, password } = req.body;

      const result = await authService.login({ email, password });

      return successResponse(res, result, 'Connexion réussie');
    } catch (error: any) {
      return errorResponse(res, error.message, 401);
    }
  }

  async getProfile(req: AuthRequest, res: Response): Promise<Response> {
    try {
      if (!req.coach) {
        return errorResponse(res, 'Non autorisé', 401);
      }

      const profile = await authService.getProfile(req.coach.id);

      return successResponse(res, profile);
    } catch (error: any) {
      return errorResponse(res, error.message, 400);
    }
  }
}
