// src/controllers/userController.js
import users from '../data/users.js';

// MENGERJAKAN TUGAS WAJIB 12.1 - Poin 1: Mengembalikan profil beserta field createdAt tanpa passwordHash
export function getMe(req, res) {
  return res.status(200).json({
    success: true,
    data: req.user, // req.user sudah di-inject bersih dan memiliki createdAt dari middleware auth.js
  });
}

export function getAllUsers(req, res) {
  const data = users.map((user) => ({
    id: user.id,
    name: user.name,
    email: user.email,
    createdAt: user.createdAt,
  }));
  return res.status(200).json({ success: true, data });
}

// MENGERJAKAN TUGAS WAJIB 12.1 - Poin 2: Endpoint menghitung jumlah total pengguna terdaftar
export function getUserCount(req, res) {
  return res.status(200).json({
    success: true,
    message: 'Berhasil mengambil jumlah pengguna terdaftar.',
    data: {
      count: users.length,
    },
  });
}
