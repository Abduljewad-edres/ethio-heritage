import { Router } from 'express';
import { getRegions, createRegion, getCategories, createCategory } from '../controllers/regionCategoryController.js';
import { authenticate, authorize } from '../middleware/auth.js';

export const regionRouter = Router();
regionRouter.get('/', getRegions);
regionRouter.post('/admin', authenticate, authorize('admin'), createRegion);

export const categoryRouter = Router();
categoryRouter.get('/', getCategories);
categoryRouter.post('/admin', authenticate, authorize('admin'), createCategory);

