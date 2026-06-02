import React from 'react';

export default function ClimateMetrics({ weatherData, aqiData }) {
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 p-4 md:p-8 mt-16 max-w-7xl mx-auto">
            {/* Kartu Suhu */}
            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Temperature</h3>
                <p className="text-3xl font-bold text-gray-800 mt-2">{weatherData ? `${weatherData.temp}°C` : '32°C'}</p>
                <span className="text-xs text-gray-500 block mt-1">Feels like {weatherData ? `${weatherData.feels_like}°C` : '35°C'}</span>
            </div>

            {/* Kartu AQI */}
            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Air Quality (AQI)</h3>
                <p className="text-3xl font-bold text-emerald-600 mt-2">{aqiData || '42'}</p>
                <span className="inline-block bg-emerald-50 text-emerald-700 text-xs px-2 py-0.5 rounded font-medium mt-1">GOOD</span>
            </div>

            {/* Kartu Hutan Tutupan (Forest Cover) */}
            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Forest Cover</h3>
                <p className="text-3xl font-bold text-gray-800 mt-2">42%</p>
                <span className="text-xs text-emerald-600 block mt-1">+1.2% increase (Nongsa replanting)</span>
            </div>

            {/* Kartu Emisi */}
            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Emissions Reduction</h3>
                <p className="text-3xl font-bold text-gray-800 mt-2">-5%</p>
                <span className="text-xs text-gray-500 block mt-1">Batu Ampar industrial sector reduction</span>
            </div>
        </div>
    );
}