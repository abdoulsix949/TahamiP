import { Router } from 'express';
import { body } from 'express-validator';
import { AuthController } from '../controllers/auth.controller';
import { authenticate } from '../middlewares/auth.middleware';
import { validate } from '../middlewares/validation.middleware';

const router = Router();
const authController = new AuthController();

// Register
router.post(
  '/register',
  validate([
    body('email').isEmail().withMessage('Email invalide'),
    body('password')
      .isLength({ min: 8 })
      .withMessage('Le mot de passe doit contenir au moins 8 caractères'),
    body('firstName').notEmpty().withMessage('Le prénom est requis'),
    body('lastName').notEmpty().withMessage('Le nom est requis'),
  ]),
  (req, res) => authController.register(req, res)
);

// Login
router.post(
  '/login',
  validate([
    body('email').isEmail().withMessage('Email invalide'),
    body('password').notEmpty().withMessage('Le mot de passe est requis'),
  ]),
  (req, res) => authController.login(req, res)
);

// Get profile
router.get('/profile', authenticate, (req, res) =>
  authController.getProfile(req, res)
);

export default router;
