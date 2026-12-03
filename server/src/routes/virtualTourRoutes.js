import { Router } from 'express';
import {
  getVirtualTours,
  getVirtualTourByIdOrSlug,
  createVirtualTour,
  updateVirtualTour,
  deleteVirtualTour,
} from '../controllers/virtualTourController.js';
import { authenticate, authorize, optionalAuth } from '../middleware/auth.js';

const router = Router();

// Public routes
router.get('/', optionalAuth, getVirtualTours);
router.get('/:idOrSlug', getVirtualTourByIdOrSlug);

// Admin-only management routes
router.post('/', authenticate, authorize('admin'), createVirtualTour);
router.put('/:id', authenticate, authorize('admin'), updateVirtualTour);
router.delete('/:id', authenticate, authorize('admin'), deleteVirtualTour);

export default router;

