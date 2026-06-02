import express from 'express';
import Report from '../models/Report.js';

const router = express.Router();

// 1. Endpoint Get Eco-Pulse & Climate Stats (Untuk Halaman Utama)
router.get('/ecopulse', (req, res) => {
    res.json({
        success: true,
        metrics: { temp: 32, aqi: 45, forestCover: 42, emissions: -5, renewables: 18 },
        summary: "Overall conditions are favorable today. Air quality remains 'Good' across most districts."
    });
});

// 2. Endpoint Get Daftar Seluruh Pengaduan Warga
router.get('/reports', async (req, res) => {
    try {
        const allReports = await Report.findAll({ order: [['createdAt', 'DESC']] });
        res.json({ success: true, total: allReports.length, data: allReports });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// 3. Endpoint Post Pengaduan Baru dari Warga
router.post('/reports', async (req, res) => {
    try {
        const { title, description, category, location } = req.body;
        const newReport = await Report.create({ title, description, category, location });
        res.status(201).json({ success: true, message: 'Laporan berhasil terkirim ke dinas terkait!', data: newReport });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// 4. Endpoint Simulasi Pelacakan Armada Truk Sampah (Fleet Control)
router.get('/fleet-status', (req, res) => {
    res.json({
        success: true,
        active_trucks: 18,
        coverage: '84%',
        total_waste: '142 Ton',
        trucks: [
            { id: 'T1', zone: 'Batam Kota', route: 'Batam Center - Greenland', eta: '4 Menit', status: 'OPERASIONAL', capacity: '7.2 / 10 Ton' },
            { id: 'T4', zone: 'Sekupang', route: 'Tiban Indah - Sei Harapan', eta: '18 Menit', status: 'MENUJU TPA', capacity: '10 / 10 Ton' }
        ]
    });
});

export default router;
