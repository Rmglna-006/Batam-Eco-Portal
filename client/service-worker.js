import { registerRoute } from 'workbox-routing';
import { NetworkOnly } from 'workbox-strategies';
import { BackgroundSyncPlugin } from 'workbox-background-sync';

// Definisikan plugin sinkronisasi latar belakang
const bgSyncPlugin = new BackgroundSyncPlugin('reportQueue', {
    maxRetentionTime: 24 * 60 // Mencoba mengirim ulang data selama maksimal 24 jam
});

// Daftarkan rute kirim laporan insiden ke antrean sinkronisasi jika gagal karena luring
registerRoute(
    (({ url }) => url.pathname === '/api/v1/incidents/report'),
    new NetworkOnly({
        plugins: [bgSyncPlugin]
    }),
    'POST'
);