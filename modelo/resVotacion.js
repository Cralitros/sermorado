const {DataTypes} = require('sequelize');
const sequelize = require('../db/database');


const ResVotacion = sequelize.define('ResVotacion', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false
    },
    partidario_dni: {
        type: DataTypes.STRING(8),
        allowNull: false,
    },
    votacion_id: {
        type: DataTypes.INTEGER,
        allowNull: false,       
    },
    respuesta:{
        type: DataTypes.TEXT('long'),
        allowNull: true,
    }
}, {
    tableName: 'ResVotacion',
    timestamps: true, // Agregar timestamps
    createdAt: 'created_at', // Nombre de la columna para createdAt
    updatedAt: 'updated_at', // Nombre de la columna para updatedAt
});


module.exports = ResVotacion;