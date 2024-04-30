const {DataTypes} = require('sequelize');
const sequelize = require('../db/database');

const Avisos = sequelize.define('Avisos', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false
    },
    foto: {
        type: DataTypes.TEXT('long'),
        allowNull: true
    },
    texto: {
        type: DataTypes.TEXT,
        allowNull: true
    },
    partidario_dni: {
        type: DataTypes.STRING(8),
        allowNull: false
    }
   
}, {
    tableName: 'aviso',
    timestamps: true, // Agregar timestamps
    createdAt: 'created_at', // Nombre de la columna para createdAt
    updatedAt: 'updated_at', // Nombre de la columna para updatedAt
});



/*Nacimiento.belongsTo(Departamento, { foreignKey: 'departamento_nacimiento_id' });
Departamento.hasMany(Nacimiento, { foreignKey: 'departamento_id' });*/

//Departamento.hasMany(Provincia, { foreignKey: 'departamento_id', sourceKey: 'id' });

module.exports = Avisos;