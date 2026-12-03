import { Router } from 'express';
import { getProfile, updateProfile, getAdminUsers, updateUserStatus, updateUserRole } from '../controllers/userController.js';
import { authenticate, authorize } from '../middleware/auth.js';

const router = Router();

router.get('/profile', authenticate, getProfile);
router.patch('/profile', authenticate, updateProfile);

// Admin user management routes
router.get('/admin/users', authenticate, authorize('admin'), getAdminUsers);
router.patch('/admin/users/:id/status', authenticate, authorize('admin'), updateUserStatus);
router.patch('/admin/users/:id/role', authenticate, authorize('admin'), updateUserRole);

export default router;

