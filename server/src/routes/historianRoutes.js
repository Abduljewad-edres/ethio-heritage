import { Router } from 'express';
import { applyForHistorian, getHistorianApplications, reviewHistorianApplication } from '../controllers/historianController.js';
import { authenticate, authorize } from '../middleware/auth.js';

const router = Router();

router.post('/apply', authenticate, applyForHistorian);
router.get('/admin/applications', authenticate, authorize('admin'), getHistorianApplications);
router.patch('/admin/applications/:id/review', authenticate, authorize('admin'), reviewHistorianApplication);

export default router;

