import { Router } from 'express';
import {
  createContribution,
  getMyContributions,
  getAdminContributions,
  reviewContribution,
} from '../controllers/contributionController.js';
import { authenticate, authorize } from '../middleware/auth.js';

const router = Router();

// Contributor submission routes
router.post('/', authenticate, authorize('admin', 'historian', 'institution'), createContribution);
router.get('/my', authenticate, getMyContributions);

// Admin / Reviewer review routes
router.get('/admin', authenticate, authorize('admin'), getAdminContributions);
router.post('/:id/reviews', authenticate, authorize('admin'), reviewContribution);

export default router;

