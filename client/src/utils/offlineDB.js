// client/src/utils/offlineDb.js
import { openDB } from 'idb';

const DB_NAME = 'BatamEcoPortal_Offline';
const STORE_NAME = 'incident_reports';

// Inisialisasi Database Lokal di Browser (IndexedDB)
export async function initOfflineDB() {
    return openDB(DB_NAME, 1, {
        upgrade(db) {
            if (!db.objectStoreNames.contains(STORE_NAME)) {
                db.createObjectStore(STORE_NAME, { keyPath: 'id', autoIncrement: true });
            }
        },
    });
}

// Simpan laporan ke database lokal saat internet offline
export async function saveReportOffline(reportData) {
    const db = await initOfflineDB();
    await db.add(STORE_NAME, { ...reportData, status: 'pending_sync', createdAt: new Date().toISOString() });
    console.log("Data berhasil disimpan secara lokal (Offline Mode).");
}

// Mengambil semua data yang tertunda untuk disinkronisasikan ke backend saat online
export async function getPendingReports() {
    const db = await initOfflineDB();
    return db.getAll(STORE_NAME);
}

// Menghapus data lokal setelah sukses diunggah ke server backend
export async function clearSyncedReport(id) {
    const db = await initOfflineDB();
    await db.delete(STORE_NAME, id);
}
