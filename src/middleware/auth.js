// src/middleware/auth.js
import jwt from 'jsonwebtoken';
import users from '../data/users.js';

function protect(req, res, next) {
  const authorization = req.headers.authorization || '';

  // Memastikan format header menggunakan 'Bearer <token>'
  if (!authorization.startsWith('Bearer')) {
    return res.status(401).json({
      success: false,
      message: 'Akses ditolak. Sertakan Bearer token yang valid.',
    });
  }

  const token = authorization.substring(7).trim();
  if (!token) {
    return res.status(401).json({
      success: false,
      message: 'Token tidak ditemukan.',
    });
  }

  try {
    // Memverifikasi signature token JWT (Hanya menerima algoritma HS256)
    const decoded = jwt.verify(token, process.env.JWT_SECRET, {
      algorithms: ['HS256'],
    });

    // Mencari data user di database berdasarkan ID (decoded.sub)
    const user = users.find((item) => item.id === decoded.sub);
    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Pengguna untuk token ini tidak ditemukan.',
      });
    }

    // MENGERJAKAN TUGAS WAJIB 12.1: Menempelkan field createdAt ke req.user tanpa passwordHash
    req.user = {
      id: user.id,
      name: user.name,
      email: user.email,
      createdAt: user.createdAt, // Diambil secara otomatis dari database in-memory
    };

    return next();
  } catch (error) {
    const message =
      error.name === 'TokenExpiredError'
        ? 'Token sudah kedaluwarsa. Silakan login kembali.'
        : 'Token tidak valid atau sudah dimodifikasi.';
    return res.status(401).json({ success: false, message });
  }
}

export { protect };
