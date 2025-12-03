import { Router } from 'express';
import { body } from 'express-validator';
import { CoacheeController } from '../controllers/coachee.controller';
import { authenticate } from '../middlewares/auth.middleware';
import { validate } from '../middlewares/validation.middleware';

const router = Router();
const coacheeController = new CoacheeController();

// Toutes les routes sont protégées
router.use(authenticate);

// CRUD Coachés
router.get('/', (req, res) => coacheeController.getAll(req, res));

router.get('/:id', (req, res) => coacheeController.getById(req, res));

router.post(
  '/',
  validate([
    body('email').isEmail().withMessage('Email invalide'),
    body('firstName').notEmpty().withMessage('Le prénom est requis'),
    body('lastName').notEmpty().withMessage('Le nom est requis'),
  ]),
  (req, res) => coacheeController.create(req, res)
);

router.put('/:id', (req, res) => coacheeController.update(req, res));

router.delete('/:id', (req, res) => coacheeController.delete(req, res));

router.get('/:id/stats', (req, res) => coacheeController.getStats(req, res));

export default router;
