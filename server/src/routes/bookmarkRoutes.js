import { Router } from 'express';
import { getBookmarks, addBookmark, removeBookmark } from '../controllers/bookmarkController.js';
import { authenticate } from '../middleware/auth.js';

const router = Router();

router.use(authenticate);
router.get('/', getBookmarks);
router.post('/', addBookmark);
router.delete('/:heritageRecordId', removeBookmark);

export default router;

