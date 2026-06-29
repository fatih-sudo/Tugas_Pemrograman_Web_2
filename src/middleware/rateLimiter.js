// src/middleware/rateLimiter.js
import rateLimit from 'express-rate-limit';

export const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 menit (sesuai modul)
  max: 10, // Maksimum 10 percobaan request per IP
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message:
      'Terlalu banyak percobaan autentikasi. Coba kembali 15 menit lagi.',
  },
});
