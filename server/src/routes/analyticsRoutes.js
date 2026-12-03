import { Router } from 'express';
import {
  getOverview,
  getContentAnalytics,
  getRegionAnalytics,
  getAuditLogs,
} from '../controllers/analyticsController.js';
import { authenticate, authorize } from '../middleware/auth.js';

const router = Router();

router.use(authenticate, authorize('admin'));
router.get('/overview', getOverview);
router.get('/content', getContentAnalytics);
router.get('/regions', getRegionAnalytics);
router.get('/audit-logs', getAuditLogs);

export default router;

