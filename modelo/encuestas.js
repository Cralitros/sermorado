const {DataTypes} = require('sequelize');
const sequelize = require('../db/database');
const resEncuesta = require('../modelo/resEncuesta');

const Encuesta = sequelize.define('Encuesta', {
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
    preguntas: {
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
    tableName: 'encuesta',
    timestamps: true, // Agregar timestamps
    createdAt: 'created_at', // Nombre de la columna para createdAt
    updatedAt: 'updated_at', // Nombre de la columna para updatedAt
});

resEncuesta.belongsTo(Encuesta, { foreignKey: 'encuesta_id', onDelete: 'CASCADE', onUpdate: 'CASCADE'  });
Encuesta.hasMany(resEncuesta, { foreignKey: 'encuesta_id', onDelete: 'CASCADE', onUpdate: 'CASCADE' });

module.exports = Encuesta;