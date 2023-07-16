const {DataTypes} = require('sequelize');
const sequelize = require('../db/database');
const Distrito = require('../modelo/distrito');


const Provincia = sequelize.define('provincia', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false
    },
    provincia: {
        type: DataTypes.STRING(45),
        allowNull: true,
    },
    valor:{
        type: DataTypes.STRING(45),
        allowNull: true,
    },
    departamento_id:{
        type: DataTypes.INTEGER,
        allowNull: false,
    }
}, {
    tableName: 'provincia',
    timestamps: true, // Agregar timestamps
    createdAt: 'created_at', // Nombre de la columna para createdAt
    updatedAt: 'updated_at', // Nombre de la columna para updatedAt
});

Distrito.belongsTo(Provincia, { foreignKey: 'provincia_id' });
Provincia.hasMany(Distrito, { foreignKey: 'provincia_id' });

//Provincia.hasMany(Distrito, { foreignKey: 'provincia_id', sourceKey: 'id' });
module.exports = Provincia;