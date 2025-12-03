import { Router } from 'express';
import { body } from 'express-validator';
import { ContentController } from '../controllers/content.controller';
import { authenticate } from '../middlewares/auth.middleware';
import { validate } from '../middlewares/validation.middleware';

const router = Router();
const contentController = new ContentController();

// Toutes les routes sont protégées
router.use(authenticate);

// CRUD Contenus
router.get('/', (req, res) => contentController.getAll(req, res));

router.get('/:id', (req, res) => contentController.getById(req, res));

router.post(
  '/',
  validate([
    body('type').isIn(['DOCUMENT', 'VIDEO', 'AUDIO', 'ARTICLE', 'EXERCISE']).withMessage('Type invalide'),
    body('title').notEmpty().withMessage('Le titre est requis'),
    body('description').notEmpty().withMessage('La description est requise'),
  ]),
  (req, res) => contentController.create(req, res)
);

router.put('/:id', (req, res) => contentController.update(req, res));

router.delete('/:id', (req, res) => contentController.delete(req, res));

router.post('/:id/publish', (req, res) => contentController.publish(req, res));

router.post('/:id/views', (req, res) => contentController.incrementViews(req, res));

router.post('/:id/downloads', (req, res) => contentController.incrementDownloads(req, res));

export default router;
