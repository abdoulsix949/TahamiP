import { Router } from 'express';
import { body } from 'express-validator';
import { SessionController } from '../controllers/session.controller';
import { authenticate } from '../middlewares/auth.middleware';
import { validate } from '../middlewares/validation.middleware';

const router = Router();
const sessionController = new SessionController();

// Toutes les routes sont protégées
router.use(authenticate);

// CRUD Sessions
router.get('/', (req, res) => sessionController.getAll(req, res));

router.get('/calendar', (req, res) => sessionController.getCalendar(req, res));

router.get('/:id', (req, res) => sessionController.getById(req, res));

router.post(
  '/',
  validate([
    body('coacheeId').notEmpty().withMessage('Le coaché est requis'),
    body('scheduledAt').isISO8601().withMessage('Date invalide'),
    body('duration').isInt({ min: 15 }).withMessage('Durée invalide'),
    body('type').isIn(['DISCOVERY', 'INDIVIDUAL', 'FOLLOWUP', 'EVALUATION', 'GROUP']).withMessage('Type invalide'),
    body('modality').isIn(['VIDEO', 'PHONE', 'IN_PERSON']).withMessage('Modalité invalide'),
  ]),
  (req, res) => sessionController.create(req, res)
);

router.put('/:id', (req, res) => sessionController.update(req, res));

router.delete('/:id', (req, res) => sessionController.delete(req, res));

export default router;
