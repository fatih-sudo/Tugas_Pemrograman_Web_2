// src/controllers/authController.js
import bcrypt from 'bcryptjs';
import { randomUUID } from 'crypto';
import { validationResult } from 'express-validator';
import users from '../data/users.js';
import generateToken from '../utils/generateToken.js';

function validationErrorResponse(req, res) {
  const errors = validationResult(req);
  if (errors.isEmpty()) return null;
  return res.status(422).json({
    success: false,
    message: 'Data yang dikirim belum valid.',
    errors: errors.array().map((error) => ({
      field: error.path,
      message: error.msg,
    })),
  });
}

function publicUser(user) {
  return { id: user.id, name: user.name, email: user.email };
}

export async function register(req, res, next) {
  try {
    const invalidResponse = validationErrorResponse(req, res);
    if (invalidResponse) return invalidResponse;

    const name = req.body.name.trim();
    const email = req.body.email.toLowerCase();
    const password = req.body.password;

    const existingUser = users.find((user) => user.email === email);
    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: 'Email sudah terdaftar. Gunakan email lain atau login.',
      });
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const newUser = {
      id: randomUUID(),
      name,
      email,
      passwordHash,
      createdAt: new Date().toISOString(), // Disimpan untuk kebutuhan Tugas Wajib
    };

    users.push(newUser);

    return res.status(201).json({
      success: true,
      message: 'Registrasi berhasil.',
      data: publicUser(newUser),
      token: generateToken(newUser),
    });
  } catch (error) {
    return next(error);
  }
}

export async function login(req, res, next) {
  try {
    const invalidResponse = validationErrorResponse(req, res);
    if (invalidResponse) return invalidResponse;

    const email = req.body.email.toLowerCase();
    const password = req.body.password;

    const user = users.find((item) => item.email === email);
    const passwordMatches = user
      ? await bcrypt.compare(password, user.passwordHash)
      : false;

    // Menggunakan pesan error generik demi alasan keamanan siber
    if (!passwordMatches) {
      return res.status(401).json({
        success: false,
        message: 'Email atau password salah.',
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Login berhasil.',
      data: publicUser(user),
      token: generateToken(user),
    });
  } catch (error) {
    return next(error);
  }
}
