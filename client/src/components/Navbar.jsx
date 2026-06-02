import React from 'react';

export default function Navbar({ activeTab, setActiveTab }) {
    const menus = [
        { id: 'home', label: 'Home' },
        { id: 'traffic', label: 'Traffic Map' },
        { id: 'waste', label: 'Waste Management' }
    ];

    return (
        <nav style={{ background: '#074837', padding: '15px 40px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', color: 'white', fontFamily: 'sans-serif' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div style={{ background: '#f1c40f', width: '12px', height: '12px', borderRadius: '5px' }}></div>
                <h2 style={{ margin: 0, fontSize: '20px', fontWeight: 'bold', letterSpacing: '0.5px' }}>Batam EcoPortal</h2>
            </div>
            <div style={{ display: 'flex', gap: '30px' }}>
                {menus.map(menu => (
                    <span key={menu.id} onClick={() => setActiveTab(menu.id)} style={{ cursor: 'pointer', fontSize: '15px', fontWeight: activeTab === menu.id ? 'bold' : 'normal', borderBottom: activeTab === menu.id ? '2px solid #f1c40f' : 'none', paddingBottom: '5px', transition: 'all 0.2s' }}>
                        {menu.label}
                    </span>
                ))}
            </div>
            <div style={{ display: 'flex', gap: '15px' }}>
                <button style={{ background: 'transparent', color: 'white', border: 'none', cursor: 'pointer', fontSize: '14px' }}>Register</button>
                <button style={{ background: '#ffd54f', color: '#2c3e50', border: 'none', padding: '8px 20px', borderRadius: '5px', fontWeight: 'bold', cursor: 'pointer' }}>Login</button>
            </div>
        </nav>
    );
}
