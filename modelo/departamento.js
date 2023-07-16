const {DataTypes} = require('sequelize');
const sequelize = require('../db/database');
const Provincia = require('../modelo/provincia');

const Departamento = sequelize.define('departamento', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false
    },
    departamento: {
        type: DataTypes.STRING(45),
        allowNull: true,
    },
    valor:{
        type: DataTypes.STRING(45),
        allowNull: true,
    }
}, {
    tableName: 'departamento',
    timestamps: true, // Agregar timestamps
    createdAt: 'created_at', // Nombre de la columna para createdAt
    updatedAt: 'updated_at', // Nombre de la columna para updatedAt
});

Provincia.belongsTo(Departamento, { foreignKey: 'departamento_id' });
Departamento.hasMany(Provincia, { foreignKey: 'departamento_id' });
//Departamento.hasMany(Provincia, { foreignKey: 'departamento_id', sourceKey: 'id' });

module.exports = Departamento;