import React, { useState } from 'react';
import axios from 'axios';
import { saveReportOffline } from '../utils/offlineDB.js';

export default function IncidentForm({ onReportAdded }) {
    const [formData, setFormData] = useState({ title: '', description: '', category: 'Waste Management', location: '' });
    const [notif, setNotif] = useState({ type: '', text: '' });

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!navigator.onLine) {
            await saveReportOffline(formData);
            setNotif({ type: 'warn', text: 'Koneksi terputus! Laporan aman disimpan di browser lokal Anda (Offline).' });
            setFormData({ title: '', description: '', category: 'Waste Management', location: '' });
            return;
        }
        try {
            const res = await axios.post('http://localhost:5000/api/v1/reports', formData);
            if (res.data.success) {
                setNotif({ type: 'success', text: 'Laporan Anda sukses terkirim ke database pusat Batam!' });
                setFormData({ title: '', description: '', category: 'Waste Management', location: '' });
                if (onReportAdded) onReportAdded();
            }
        } catch (err) {
            setNotif({ type: 'error', text: 'Gagal mengirim aduan: ' + err.message });
        }
    };

    return (
        <div style={{ background: 'white', padding: '25px', borderRadius: '12px', boxShadow: '0 4px 15px rgba(0,0,0,0.05)' }}>
            <h3 style={{ marginTop: 0, color: '#074837', fontSize: '18px' }}>Laporkan Insiden Lingkungan</h3>
            {notif.text && <div style={{ padding: '10px', borderRadius: '6px', marginBottom: '15px', fontSize: '14px', background: notif.type === 'success' ? '#d4edda' : '#f8d7da', color: notif.type === 'success' ? '#155724' : '#721c24' }}>{notif.text}</div>}
            <form onSubmit={handleSubmit}>
                <input type="text" placeholder="Judul Masalah (Misal: Banjir Bandang)" value={formData.title} onChange={e => setFormData({ ...formData, title: e.target.value })} required style={{ width: '100%', padding: '12px', marginBottom: '12px', borderRadius: '6px', border: '1px solid #dee2e6', boxSizing: 'border-box' }} />
                <textarea placeholder="Ceritakan kronologi lengkap kejadian..." value={formData.description} onChange={e => setFormData({ ...formData, description: e.target.value })} required style={{ width: '100%', padding: '12px', marginBottom: '12px', borderRadius: '6px', border: '1px solid #dee2e6', height: '90px', boxSizing: 'border-box' }} />
                <select value={formData.category} onChange={e => setFormData({ ...formData, category: e.target.value })} style={{ width: '100%', padding: '12px', marginBottom: '12px', borderRadius: '6px', border: '1px solid #dee2e6' }}>
                    <option value="Waste Management">Pengelolaan Sampah</option>
                    <option value="Traffic">Lalu Lintas / Jalan Rusak</option>
                    <option value="Flooding">Banjir / Drainase Tersumbat</option>
                </select>
                <input type="text" placeholder="Lokasi Spesifik (Contoh: Nagoya Hill)" value={formData.location} onChange={e => setFormData({ ...formData, location: e.target.value })} required style={{ width: '100%', padding: '12px', marginBottom: '18px', borderRadius: '6px', border: '1px solid #dee2e6', boxSizing: 'border-box' }} />
                <button type="submit" style={{ width: '100%', padding: '14px', background: '#074837', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold', fontSize: '15px' }}>Kirim Laporan</button>
            </form>
        </div>
    );
}
