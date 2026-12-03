import { Router } from 'express';
import {
  getStories,
  getStoryById,
  createStory,
  updateStory,
  deleteStory,
} from '../controllers/storyController.js';
import { authenticate, authorize, optionalAuth } from '../middleware/auth.js';

const router = Router();

router.get('/', optionalAuth, getStories);
router.get('/:id', optionalAuth, getStoryById);
router.post('/', authenticate, authorize('admin', 'historian', 'institution', 'user'), createStory);
router.put('/:id', authenticate, authorize('admin', 'historian', 'institution'), updateStory);
router.delete('/:id', authenticate, authorize('admin', 'historian', 'institution'), deleteStory);

export default router;

