import { Router } from 'express';
import {
  register,
  login,
  getMe,
  forgotPassword,
  resetPassword,
  uploadRegistrationDocument,
  getRegistrationDocument,
} from '../controllers/authController.js';
import { authenticate } from '../middleware/auth.js';
import { docUpload } from '../middleware/upload.js';

const router = Router();

router.post('/upload-document', (req, res, next) => {
  docUpload.single('file')(req, res, (err) => {
    if (err) {
      return res.status(400).json({ success: false, message: err.message || 'File upload failed.' });
    }
    return next();
  });
}, uploadRegistrationDocument);
router.get('/documents/:id', getRegistrationDocument);
router.post('/register', register);
router.post('/login', login);
router.post('/logout', (req, res) => res.json({ success: true, message: 'Logged out successfully.' }));
router.post('/forgot-password', forgotPassword);
router.post('/reset-password', resetPassword);
router.get('/me', authenticate, getMe);

export default router;

