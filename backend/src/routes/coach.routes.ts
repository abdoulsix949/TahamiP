import { Router } from 'express';
import { body } from 'express-validator';
import { CoachController } from '../controllers/coach.controller';
import { authenticate } from '../middlewares/auth.middleware';
import { validate } from '../middlewares/validation.middleware';

const router = Router();
const coachController = new CoachController();

// Toutes les routes sont protégées
router.use(authenticate);

// Onboarding
router.post(
  '/onboarding',
  validate([
    body('step').isInt({ min: 1, max: 7 }).withMessage('Étape invalide'),
    body('data').notEmpty().withMessage('Les données sont requises'),
  ]),
  (req, res) => coachController.updateOnboarding(req, res)
);

router.post('/onboarding/complete', (req, res) =>
  coachController.completeOnboarding(req, res)
);

// Profile
router.put('/profile', (req, res) => coachController.updateProfile(req, res));

// Dashboard
router.get('/dashboard/stats', (req, res) =>
  coachController.getDashboardStats(req, res)
);

// Certifications
router.get('/certifications', (req, res) =>
  coachController.getCertifications(req, res)
);
router.post('/certifications', (req, res) =>
  coachController.addCertification(req, res)
);
router.delete('/certifications/:id', (req, res) =>
  coachController.deleteCertification(req, res)
);

// Experiences
router.get('/experiences', (req, res) =>
  coachController.getExperiences(req, res)
);
router.post('/experiences', (req, res) =>
  coachController.addExperience(req, res)
);
router.delete('/experiences/:id', (req, res) =>
  coachController.deleteExperience(req, res)
);

// Pricing
router.get('/pricing', (req, res) => coachController.getPricing(req, res));
router.put('/pricing', (req, res) => coachController.updatePricing(req, res));

// Availability
router.get('/availability', (req, res) =>
  coachController.getAvailability(req, res)
);
router.post('/availability', (req, res) =>
  coachController.addAvailability(req, res)
);
router.delete('/availability/:id', (req, res) =>
  coachController.deleteAvailability(req, res)
);

export default router;
