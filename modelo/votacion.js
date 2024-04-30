const {DataTypes} = require('sequelize');
const sequelize = require('../db/database');
const resVotacion = require('../modelo/resVotacion');

const Votacion = sequelize.define('Votacion', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false
    },
    nombre: {
        type: DataTypes.TEXT,
        allowNull: true,
    },
    pregunta: {
        type: DataTypes.TEXT,
        allowNull: true,
    },
    fechaultima:{
        type: DataTypes.DATE,
        allowNull: true,
    },
    activo:{
        type: DataTypes.BOOLEAN,
        allowNull: true,
    }
}, {
    tableName: 'votacion',
    timestamps: true, // Agregar timestamps
    createdAt: 'created_at', // Nombre de la columna para createdAt
    updatedAt: 'updated_at', // Nombre de la columna para updatedAt
});

resVotacion.belongsTo(Votacion, { foreignKey: 'votacion_id', onDelete: 'CASCADE', onUpdate: 'CASCADE'  });
Votacion.hasMany(resVotacion, { foreignKey: 'votacion_id', onDelete: 'CASCADE', onUpdate: 'CASCADE' });

module.exports = Votacion;