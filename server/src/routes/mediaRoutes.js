import { Router } from 'express';
import { uploadMedia, getMediaById, deleteMedia } from '../controllers/mediaController.js';
import { authenticate } from '../middleware/auth.js';
import { upload } from '../middleware/upload.js';

const router = Router();

router.post('/upload', authenticate, upload.single('file'), uploadMedia);
router.get('/:id', getMediaById);
router.delete('/:id', authenticate, deleteMedia);

export default router;

