import { Request, Response, NextFunction } from 'express';
import { errorResponse } from '../utils/response';

export const errorHandler = (
  err: any,
  req: Request,
  res: Response,
  next: NextFunction
): Response => {
  console.error('Error:', err);

  if (err.name === 'ValidationError') {
    return errorResponse(res, err.message, 400);
  }

  if (err.name === 'UnauthorizedError') {
    return errorResponse(res, 'Non autorisé', 401);
  }

  if (err.code === 'P2002') {
    // Prisma unique constraint error
    return errorResponse(res, 'Cette valeur existe déjà', 409);
  }

  if (err.code === 'P2025') {
    // Prisma record not found
    return errorResponse(res, 'Ressource non trouvée', 404);
  }

  return errorResponse(
    res,
    err.message || 'Une erreur est survenue',
    err.statusCode || 500
  );
};

export const notFound = (req: Request, res: Response): Response => {
  return errorResponse(res, 'Route non trouvée', 404);
};
