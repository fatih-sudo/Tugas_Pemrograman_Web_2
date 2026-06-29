// src/app.js
import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import authRoutes from './routes/authRoutes.js';
import userRoutes from './routes/userRoutes.js';
import { authLimiter } from './middleware/rateLimiter.js';
import notFound from './middleware/notFound.js';
import errorHandler from './middleware/errorHandler.js';

const app = express();

// === MIDDLEWARE KEAMANAN GLOBAL ===
app.use(helmet()); // Mengamankan header HTTP terhadap celah kerentanan umum
app.use(
  cors({
    origin: process.env.CLIENT_ORIGIN || 'http://localhost:5173',
    methods: ['GET', 'POST'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  })
);

// Membatasi ukuran body JSON input maksimal 10kb demi mencegah serangan DOS Payload besar
app.use(express.json({ limit: '10kb' }));

// === ENDPOINT UTAMA ===
// Endpoint Health Check (Mengecek status keaktifan server)
app.get('/api/health', (req, res) => {
  return res.status(200).json({
    success: true,
    message: 'Secure Profile API berjalan.',
  });
});

// Menerapkan Rate Limiter khusus untuk rute autentikasi (Register & Login)
app.use('/api/auth', authLimiter, authRoutes);
app.use('/api/users', userRoutes);

// === GLOBAL ERROR & 404 HANDLER ===
app.use(notFound);
app.use(errorHandler);

export default app;
