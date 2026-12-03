import { Router } from 'express';
import {
  getHeritageRecords,
  getFeaturedHeritage,
  getHeritageBySlugOrId,
  createHeritageRecord,
  updateHeritageRecord,
  deleteHeritageRecord,
} from '../controllers/heritageController.js';
import { authenticate, authorize, optionalAuth } from '../middleware/auth.js';

const router = Router();

router.get('/featured', getFeaturedHeritage);
router.get('/', optionalAuth, getHeritageRecords);
router.get('/:slugOrId', optionalAuth, getHeritageBySlugOrId);

// Admin and verified contributors can create
router.post('/', authenticate, authorize('admin', 'historian', 'institution'), createHeritageRecord);
router.patch('/:id', authenticate, authorize('admin', 'historian', 'institution'), updateHeritageRecord);
router.delete('/:id', authenticate, authorize('admin'), deleteHeritageRecord);

export default router;

