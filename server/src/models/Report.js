import { DataTypes } from 'sequelize';
import { sequelize } from '../config/db.js';

const Report = sequelize.define('Report', {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },
    title: {
        type: DataTypes.STRING,
        allowNull: false
    },
    description: {
        type: DataTypes.TEXT,
        allowNull: false
    },
    category: {
        type: DataTypes.ENUM('Waste Management', 'Traffic', 'Flooding', 'Climate Alert'),
        allowNull: false
    },
    location: {
        type: DataTypes.STRING, // Nama wilayah di Batam (misal: Batam Center, Tembesi)
        allowNull: false
    },
    status: {
        type: DataTypes.ENUM('pending', 'proses', 'selesai'),
        defaultValue: 'pending'
    }
}, {
    timestamps: true
});

export default Report;
