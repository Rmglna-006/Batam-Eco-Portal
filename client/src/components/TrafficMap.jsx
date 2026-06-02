import React from 'react';
import { GoogleMap, useJsApiLoader, TrafficLayer, MarkerF } from '@react-google-maps/api';

const mapContainerStyle = { width: '100%', height: '450px', borderRadius: '1rem' };
const center = { lat: 1.1281, lng: 104.0531 }; // Titik koordinat pusat Batam

export default function TrafficMapComponent() {
    const { isLoaded } = useJsApiLoader({
        id: 'google-map-script',
        googleMapsApiKey: process.env.REACT_APP_GOOGLE_MAPS_API_KEY
    });

    return isLoaded ? (
        <div className="p-4 max-w-7xl mx-auto" id="traffic">
            <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100">
                <h2 className="text-lg font-bold text-gray-800 mb-4">Live Traffic & Eco-Navigation</h2>
                <GoogleMap mapContainerStyle={mapContainerStyle} center={center} zoom={12}>
                    {/* Layer lalu lintas real-time otomatis dari Google */}
                    <TrafficLayer />
                    {/* Penanda posisi Node Pemantauan (Contoh: Batam Center) */}
                    <MarkerF position={center} title="Batam Center Monitoring Node" />
                </GoogleMap>
            </div>
        </div>
    ) : <div className="text-center py-8">Memuat Peta...</div>;
}