import express from 'express';
import multer from 'multer';
import {
  createCompanyProfile,
  getCompanyProfile,
  updateCompanyProfile,
  uploadLogo,
  uploadBanner
} from '../controllers/companyController.js';
import {
  companyProfileValidation,
  validate,
  sanitizeInput
} from '../middleware/validation.js';
import { authMiddleware } from '../middleware/auth.js';

const router = express.Router();

const storage = multer.memoryStorage();
const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(new Error('Only image files are allowed'));
    }
  }
});

router.post('/register', authMiddleware, sanitizeInput, companyProfileValidation, validate, createCompanyProfile);
router.get('/profile', authMiddleware, getCompanyProfile);
router.put('/profile', authMiddleware, sanitizeInput, updateCompanyProfile);
router.post('/upload-logo', authMiddleware, upload.single('logo'), uploadLogo);
router.post('/upload-banner', authMiddleware, upload.single('banner'), uploadBanner);

export default router;
