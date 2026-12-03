import { Router } from 'express';
import {
  getQuizzes,
  getQuizById,
  submitQuizAttempt,
  getMyQuizAttempts,
  createQuiz,
  updateQuiz,
  deleteQuiz,
} from '../controllers/quizController.js';
import { authenticate, authorize, optionalAuth } from '../middleware/auth.js';

const router = Router();

router.get('/', optionalAuth, getQuizzes);
router.get('/attempts/my', authenticate, getMyQuizAttempts);
router.get('/:id', optionalAuth, getQuizById);
router.post('/:id/attempts', optionalAuth, submitQuizAttempt);
router.post('/', authenticate, authorize('admin'), createQuiz);
router.put('/:id', authenticate, authorize('admin'), updateQuiz);
router.delete('/:id', authenticate, authorize('admin'), deleteQuiz);

export default router;

