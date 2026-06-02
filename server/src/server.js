// server/src/server.js
import express from 'express';
import cors from 'cors';
import http from 'http';
import 'dotenv/config';
import { Server } from 'socket.io';

// Jalur di bawah ini pasti benar jika semua file sudah masuk ke dalam folder src
import connectDB from './config/db.js';
import './models/Report.js';
import apiRouter from './routes/api.js';

import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import hpp from 'hpp';

const app = express();
const server = http.createServer(app);

// Inisialisasi Socket.io untuk Real-time Data
const io = new Server(server, {
    cors: {
        origin: process.env.CLIENT_URL || "http://localhost:5173",
        methods: ["GET", "POST"]
    }
});

// Koneksi ke Database Utama
connectDB();

// Middleware Keamanan (Sesuai Standar Industri OWASP)
app.use(helmet()); // Mengamankan HTTP Headers
app.use(cors({
    origin: 'http://localhost:5173', // Mengizinkan URL frontend React Anda
    methods: ['GET', 'POST'],
    credentials: true
})); app.use(express.json({ limit: '10kb' })); // Batasi ukuran json demi cegah DOS
app.use(hpp()); // Cegah HTTP Parameter Pollution

// Rate Limiting (Mencegah Bruteforce / Spam API)
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 menit
    max: 100, // Maksimal 100 request per IP
    message: 'Terlalu banyak permintaan dari IP ini, silakan coba lagi nanti.'
});
app.use('/api/', limiter);

// Definisikan Rute API (Menggantikan require lama)
app.use('/api/v1', apiRouter);

// Socket.io Real-time Event Handling
io.on('connection', (socket) => {
    console.log('Pengguna terhubung:', socket.id);

    // Dengar jika ada laporan baru dari masyarakat (Waste Management / Traffic)
    socket.on('new_report', (data) => {
        io.emit('update_dashboard', data); // Broadcast ke seluruh pengguna aktif di Batam
    });

    socket.on('disconnect', () => console.log('Pengguna terputus'));
});

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => console.log(`Server berjalan di port ${PORT}`));
