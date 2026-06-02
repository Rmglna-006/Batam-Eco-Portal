// server/src/config/db.js
import { Sequelize } from 'sequelize';

// Konfigurasi koneksi ke MySQL lokal Anda
const sequelize = new Sequelize(
    process.env.DB_NAME || 'batam_eco_portal', // Nama database di MySQL
    process.env.DB_USER || 'root',             // Username MySQL Anda
    process.env.DB_PASSWORD || '',             // Password MySQL Anda (kosongkan jika bawaan XAMPP)
    {
        host: process.env.DB_HOST || 'localhost',
        dialect: 'mysql',                        // Menyatakan kita memakai database MySQL
        logging: false                           // Biar log terminal tidak terlalu penuh
    }
);

const connectDB = async () => {
    try {
        await sequelize.authenticate();
        console.log('Database SQL (MySQL) Berhasil Terkoneksi!');

        // Sinkronisasi tabel (otomatis membuat tabel jika belum ada)
        await sequelize.sync({ force: true });
    } catch (error) {
        console.error(`Error Koneksi Database SQL: ${error.message}`);
        process.exit(1);
    }
};

export { sequelize }; // Untuk export model data nantinya
export default connectDB;
