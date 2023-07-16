const {DataTypes} = require('sequelize');
const sequelize = require('../db/database');
const Pro = require('../modelo/provincia');

const Distrito = sequelize.define('distrito', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false
    },
    distrito: {
        type: DataTypes.STRING(45),
        allowNull: true,
    },
    valor:{
        type: DataTypes.STRING(45),
        allowNull: true,
    },
    provincia_id:{
        type: DataTypes.INTEGER,
        allowNull: true,
    }
}, {
    tableName: 'distrito',
    timestamps: true, // Agregar timestamps
    createdAt: 'created_at', // Nombre de la columna para createdAt
    updatedAt: 'updated_at', // Nombre de la columna para updatedAt
});

module.exports = Distrito;