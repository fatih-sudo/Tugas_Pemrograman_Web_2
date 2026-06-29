// src/utils/generateToken.js
import jwt from 'jsonwebtoken';

function generateToken(user) {
  return jwt.sign(
    { sub: user.id }, // Claim minimum sesuai spesifikasi modul
    process.env.JWT_SECRET,
    {
      expiresIn: process.env.JWT_EXPIRES_IN || '1h',
      algorithm: 'HS256',
    }
  );
}

export default generateToken;
