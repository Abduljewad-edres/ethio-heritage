import { Router } from 'express';
import {
  applyInstitution,
  getInstitutions,
  getInstitutionById,
  updateInstitution,
  verifyInstitution,
} from '../controllers/institutionController.js';
import { authenticate, authorize } from '../middleware/auth.js';

const router = Router();

router.post('/apply', authenticate, applyInstitution);
router.get('/', getInstitutions);
router.get('/:id', getInstitutionById);
router.patch('/:id', authenticate, updateInstitution);
router.patch('/admin/:id/verify', authenticate, authorize('admin'), verifyInstitution);

export default router;

