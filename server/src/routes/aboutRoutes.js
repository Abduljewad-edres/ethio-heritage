import { Router } from 'express';
import { getAboutContent, updateAboutContent } from '../controllers/aboutController.js';
import { authenticate, authorize } from '../middleware/auth.js';

const router = Router();

router.get('/', getAboutContent);
router.put('/', authenticate, authorize('admin'), updateAboutContent);

export default router;

