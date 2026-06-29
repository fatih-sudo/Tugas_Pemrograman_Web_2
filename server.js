// server.js
import dotenv from 'dotenv';
import app from './src/app.js';

// Memuat konfigurasi dari file .env ke dalam process.env
dotenv.config();

const PORT = process.env.PORT || 3000;

// Proteksi sistem: Server akan mogok menyala jika JWT_SECRET di .env belum didefinisikan
if (!process.env.JWT_SECRET) {
  throw new Error('JWT_SECRET belum didefinisikan pada file .env.');
}

app.listen(PORT, () => {
  console.log(`Server berjalan pada http://localhost:${PORT}`);
});
