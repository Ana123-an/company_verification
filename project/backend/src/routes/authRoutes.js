import express from 'express';
import {
  register,
  login,
  verifyMobile,
  verifyEmail,
  getProfile
} from '../controllers/authController.js';
import {
  registerValidation,
  loginValidation,
  validate,
  sanitizeInput
} from '../middleware/validation.js';
import { authMiddleware } from '../middleware/auth.js';

const router = express.Router();

router.post('/register', sanitizeInput, registerValidation, validate, register);
router.post('/login', sanitizeInput, loginValidation, validate, login);
router.post('/verify-mobile', verifyMobile);
router.post('/verify-email', verifyEmail);
router.get('/profile', authMiddleware, getProfile);

export default router;
