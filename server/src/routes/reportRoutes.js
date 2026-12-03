import { Router } from 'express';
import { createReport, getAdminReports, resolveReport } from '../controllers/reportNotificationController.js';
import { authenticate, authorize } from '../middleware/auth.js';

const router = Router();

router.post('/', authenticate, createReport);
router.get('/admin', authenticate, authorize('admin'), getAdminReports);
router.patch('/admin/:id/resolve', authenticate, authorize('admin'), resolveReport);

export default router;

