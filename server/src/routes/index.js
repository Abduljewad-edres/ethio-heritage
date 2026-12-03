import { Router } from 'express';
import authRoutes from './authRoutes.js';
import userRoutes from './userRoutes.js';
import historianRoutes from './historianRoutes.js';
import institutionRoutes from './institutionRoutes.js';
import { regionRouter, categoryRouter } from './regionCategoryRoutes.js';
import heritageRoutes from './heritageRoutes.js';
import contributionRoutes from './contributionRoutes.js';
import storyRoutes from './storyRoutes.js';
import mediaRoutes from './mediaRoutes.js';
import bookmarkRoutes from './bookmarkRoutes.js';
import quizRoutes from './quizRoutes.js';
import reportRoutes from './reportRoutes.js';
import notificationRoutes from './notificationRoutes.js';
import analyticsRoutes from './analyticsRoutes.js';
import virtualTourRoutes from './virtualTourRoutes.js';
import contactRoutes from './contactRoutes.js';
import aboutRoutes from './aboutRoutes.js';

const router = Router();

router.use('/auth', authRoutes);
router.use('/users', userRoutes);
router.use('/historians', historianRoutes);
router.use('/institutions', institutionRoutes);
router.use('/regions', regionRouter);
router.use('/categories', categoryRouter);
router.use('/heritage', heritageRoutes);
router.use('/contributions', contributionRoutes);
router.use('/stories', storyRoutes);
router.use('/media', mediaRoutes);
router.use('/bookmarks', bookmarkRoutes);
router.use('/quizzes', quizRoutes);
router.use('/virtual-tours', virtualTourRoutes);
router.use('/contact', contactRoutes);
router.use('/about', aboutRoutes);
router.use('/reports', reportRoutes);
router.use('/notifications', notificationRoutes);
router.use('/admin/analytics', analyticsRoutes);

// Health check endpoint
router.get('/health', (req, res) => {
  res.json({
    status: 'ok',
    project: 'Heritage360 – Ethiopian Cultural Heritage Explorer',
    timestamp: new Date().toISOString(),
  });
});

export default router;

