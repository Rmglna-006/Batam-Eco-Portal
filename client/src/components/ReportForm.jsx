// client/src/components/ReportForm.jsx
import React, { useState } from 'react';
import axios from 'axios';

export default function ReportForm() {
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        category: 'Waste Management',
        location: ''
    });
    const [message, setMessage] = useState('');
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setMessage('');
        try {
            // Menembak langsung ke API POST backend yang sudah kita buat
            const response = await axios.post('http://localhost:5000/api/v1/reports', formData);

            if (response.data.success) {
                setMessage('Sukses: Laporan Anda berhasil disimpan ke MySQL!');
                // Reset isi form menjadi kosong kembali
                setFormData({ title: '', description: '', category: 'Waste Management', location: '' });
            }
        } catch (error) {
            setMessage('Gagal mengirim laporan: ' + (error.response?.data?.error || error.message));
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{ maxWidth: '500px', margin: '30px auto', padding: '25px', border: '1px solid #ddd', borderRadius: '10px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)', fontFamily: 'Arial, sans-serif' }}>
            <h2 style={{ textAlign: 'center', color: '#2c3e50', marginBottom: '20px' }}>Laporkan Masalah Lingkungan</h2>

            {message && (
                <div style={{ padding: '10px', borderRadius: '5px', marginBottom: '15px', backgroundColor: message.startsWith('Sukses') ? '#d4edda' : '#f8d7da', color: message.startsWith('Sukses') ? '#155724' : '#721c24' }}>
                    {message}
                </div>
            )}

            <form onSubmit={handleSubmit}>
                <div style={{ marginBottom: '15px' }}>
                    <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>Judul Laporan:</label>
                    <input type="text" name="title" value={formData.title} onChange={handleChange} placeholder="Contoh: Penumpukan Sampah Liar" required style={{ width: '100%', padding: '10px', borderRadius: '5px', border: '1px solid #ccc', boxSizing: 'border-box' }} />
                </div>

                <div style={{ marginBottom: '15px' }}>
                    <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>Deskripsi Kejadian:</label>
                    <textarea name="description" value={formData.description} onChange={handleChange} placeholder="Jelaskan detail masalah di lokasi..." required style={{ width: '100%', padding: '10px', borderRadius: '5px', border: '1px solid #ccc', height: '100px', boxSizing: 'border-box', resize: 'vertical' }} />
                </div>

                <div style={{ marginBottom: '15px' }}>
                    <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>Kategori:</label>
                    <select name="category" value={formData.category} onChange={handleChange} style={{ width: '100%', padding: '10px', borderRadius: '5px', border: '1px solid #ccc', boxSizing: 'border-box' }}>
                        <option value="Waste Management">Pengelolaan Sampah</option>
                        <option value="Traffic">Lalu Lintas / Jalan Rusak</option>
                        <option value="Flooding">Banjir / Drainase Tersumbat</option>
                    </select>
                </div>

                <div style={{ marginBottom: '20px' }}>
                    <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>Lokasi (Kecamatan/Jalan di Batam):</label>
                    <input type="text" name="location" value={formData.location} onChange={handleChange} placeholder="Contoh: Batam Kota, Depan Alun-Alun Engku Putri" required style={{ width: '100%', padding: '10px', borderRadius: '5px', border: '1px solid #ccc', boxSizing: 'border-box' }} />
                </div>

                <button type="submit" disabled={loading} style={{ backgroundColor: '#2ecc71', color: 'white', padding: '12px', border: 'none', borderRadius: '5px', cursor: 'pointer', width: '100%', fontSize: '16px', fontWeight: 'bold', transition: 'background 0.2s' }}>
                    {loading ? 'Mengirim...' : 'Kirim Laporan Sekarang'}
                </button>
            </form>
        </div>
    );
}
