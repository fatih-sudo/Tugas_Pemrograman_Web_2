// src/routes/userRoutes.js
import express from 'express';
import { protect } from '../middleware/auth.js';
import {
  getMe,
  getAllUsers,
  getUserCount,
} from '../controllers/userController.js';

const router = express.Router();

// Semua rute di bawah baris ini otomatis terproteksi dan membutuhkan Bearer Token JWT
router.use(protect);

router.get('/me', getMe);
router.get('/', getAllUsers);
router.get('/count', getUserCount); // Rute Tambahan Tugas Wajib 12.1

export default router;
