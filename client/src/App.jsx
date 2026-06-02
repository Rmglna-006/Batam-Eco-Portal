// client/src/App.jsx
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import IncidentForm from './components/IncidentForm';

// --- 1. KOMPONEN NAVBAR ATAS ---
function Navbar({ activeTab, setActiveTab }) {
    return (
        <nav style={{ background: '#074837', padding: '15px 40px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', color: 'white', fontFamily: 'sans-serif' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <h2 style={{ margin: 0, fontSize: '20px', fontWeight: 'bold' }}>🌱 Batam EcoPortal</h2>
            </div>
            <div style={{ display: 'flex', gap: '30px' }}>
                {['home', 'traffic', 'waste'].map((tab) => (
                    <span key={tab} onClick={() => setActiveTab(tab)} style={{ cursor: 'pointer', fontWeight: activeTab === tab ? 'bold' : 'normal', borderBottom: activeTab === tab ? '2px solid #ffd54f' : 'none', paddingBottom: '5px' }}>
                        {tab === 'home' ? 'Home' : tab === 'traffic' ? 'Traffic Map' : 'Waste Management'}
                    </span>
                ))}
            </div>
            <div>
                <button style={{ background: '#ffd54f', color: '#2c3e50', border: 'none', padding: '8px 20px', borderRadius: '5px', fontWeight: 'bold', cursor: 'pointer' }}>Login</button>
            </div>
        </nav>
    );
}

// --- 2. KOMPONEN METRIK IKLIM ---
function ClimateMetrics() {
    return (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '20px', marginBottom: '30px' }}>
            {[
                { title: 'Suhu Udara', val: '32°C', c: '#2c3e50' },
                { title: 'Indeks AQI', val: '45 (Baik)', c: '#27ae60' },
                { title: 'Tutupan Hutan', val: '42%', c: '#2980b9' },
                { title: 'Reduksi Emisi', val: '-5%', c: '#e74c3c' }
            ].map((m, i) => (
                <div key={i} style={{ background: 'white', padding: '20px', borderRadius: '10px', boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>
                    <h5 style={{ margin: '0 0 8px 0', color: '#6c757d' }}>{m.title}</h5>
                    <h2 style={{ margin: 0, color: m.c }}>{m.val}</h2>
                </div>
            ))}
        </div>
    );
}

// --- 3. HALAMAN UTAMA GABUNGAN ---
export default function App() {
    const [activeTab, setActiveTab] = useState('home');
    const [reports, setReports] = useState([]);
    const [fleet, setFleet] = useState(null);

    // Fungsi memanggil data dari backend MySQL
    const loadData = async () => {
        try {
            const resReports = await axios.get('http://localhost:5000/api/v1/reports');
            setReports(resReports.data.data || []);
            const resFleet = await axios.get('http://localhost:5000/api/v1/fleet-status');
            setFleet(resFleet.data);
        } catch (err) {
            console.error("Gagal sinkronisasi data:", err.message);
        }
    };

    useEffect(() => { loadData(); }, []);

    return (
        <div style={{ background: '#f8f9fa', minHeight: '100vh', fontFamily: 'sans-serif' }}>
            <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />

            {/* KONTEN TAB: HOME */}
            {activeTab === 'home' && (
                <div style={{ maxWidth: '1200px', margin: '30px auto', padding: '0 20px' }}>
                    <div style={{ background: 'linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.4)), url("https://unsplash.com") center/cover', padding: '60px 40px', borderRadius: '15px', color: 'white', marginBottom: '30px' }}>
                        <h1 style={{ fontSize: '32px', margin: '0 0 10px 0' }}>Mari Bersama Menjaga Lingkungan Kota Batam</h1>
                        <p style={{ margin: 0, opacity: 0.9 }}>Digitalisasi tata kelola kota yang transparan, modern, dan berbasis data.</p>
                    </div>

                    <ClimateMetrics />

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '30px' }}>
                        {/* Form Pengaduan */}
                        <IncidentForm onReportAdded={loadData} />

                        {/* Daftar Laporan dari MySQL */}
                        <div style={{ background: 'white', padding: '25px', borderRadius: '12px', boxShadow: '0 4px 15px rgba(0,0,0,0.05)' }}>
                            <h3 style={{ marginTop: 0, borderBottom: '2px solid #f1f3f5', paddingBottom: '12px', color: '#074837' }}>📋 Alur Laporan Masuk Warga ({reports.length})</h3>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '15px', maxHeight: '380px', overflowY: 'auto' }}>
                                {reports.length === 0 ? (
                                    <p style={{ color: '#adb5bd', textAlign: 'center', padding: '20px' }}>Belum ada laporan dari warga di database MySQL.</p>
                                ) : (
                                    reports.map(r => (
                                        <div key={r.id} style={{ padding: '15px', border: '1px solid #f1f3f5', borderRadius: '8px', background: '#fcfdfd' }}>
                                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px' }}>
                                                <strong style={{ color: '#2c3e50' }}>{r.title}</strong>
                                                <span style={{ fontSize: '11px', background: '#e8f8f5', color: '#16a085', padding: '2px 8px', borderRadius: '10px', fontWeight: 'bold' }}>{r.category}</span>
                                            </div>
                                            <p style={{ margin: '0 0 8px 0', fontSize: '14px', color: '#6c757d' }}>{r.description}</p>
                                            <small style={{ color: '#adb5bd' }}>📍 {r.location} • Status: <b>{r.status}</b></small>
                                        </div>
                                    ))
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* KONTEN TAB: TRAFFIC MAP */}
            {activeTab === 'traffic' && (
                <div style={{ maxWidth: '1200px', margin: '30px auto', padding: '0 20px' }}>
                    <div style={{ background: 'white', padding: '25px', borderRadius: '12px', boxShadow: '0 4px 15px rgba(0,0,0,0.05)' }}>
                        <h2 style={{ marginTop: 0, color: '#074837' }}>🚗 Eco-Impact Live Traffic Map</h2>
                        <div style={{ background: '#e9ecef', height: '400px', borderRadius: '8px', display: 'flex', justifyContent: 'center', alignItems: 'center', color: '#6c757d', border: '2px dashed #ced4da', fontSize: '18px' }}>
                            🗺️ [Simulasi Integrasi Jalur Padat Jl. Ahmad Yani & Simpang Panbil]
                        </div>
                    </div>
                </div>
            )}

            {/* KONTEN TAB: WASTE MANAGEMENT */}
            {activeTab === 'waste' && (
                <div style={{ maxWidth: '1200px', margin: '30px auto', padding: '0 20px' }}>
                    <div style={{ background: 'white', padding: '25px', borderRadius: '12px', boxShadow: '0 4px 15px rgba(0,0,0,0.05)' }}>
                        <h2 style={{ marginTop: 0, color: '#074837' }}>🚛 Fleet Control & Truck Tracking</h2>
                        {fleet && (
                            <div>
                                <p>Armada Aktif: <b>{fleet.active_trucks}</b> | Kapasitas: <b>{fleet.coverage}</b> | Total Sampah Terangkut: <b>{fleet.total_waste}</b></p>
                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginTop: '20px' }}>
                                    {fleet.trucks?.map(t => (
                                        <div key={t.id} style={{ padding: '15px', border: '1px solid #dee2e6', borderRadius: '8px', background: '#f8f9fa' }}>
                                            <h4>{t.id} - {t.zone}</h4>
                                            <p style={{ margin: '5px 0' }}>Rute: {t.route}</p>
                                            <p style={{ margin: '5px 0' }}>Muatan: <b>{t.capacity}</b></p>
                                            <span style={{ background: '#f39c12', color: 'white', padding: '3px 8px', borderRadius: '4px', fontSize: '12px', fontWeight: 'bold' }}>{t.status} (ETA: {t.eta})</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
}
