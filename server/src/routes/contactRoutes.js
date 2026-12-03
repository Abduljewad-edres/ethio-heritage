import { Router } from 'express';
import {
  submitContactMessage,
  getContactMessages,
  updateMessageStatus,
  deleteContactMessage,
  getContactInfo,
  updateContactInfo,
} from '../controllers/contactController.js';
import { authenticate, authorize } from '../middleware/auth.js';

const router = Router();

// Public routes
router.post('/', submitContactMessage);
router.get('/info', getContactInfo);

// Admin-only management
router.get('/', authenticate, authorize('admin'), getContactMessages);
router.patch('/:id/status', authenticate, authorize('admin'), updateMessageStatus);
router.delete('/:id', authenticate, authorize('admin'), deleteContactMessage);
router.put('/info', authenticate, authorize('admin'), updateContactInfo);

export default router;

