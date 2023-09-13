const {DataTypes} = require('sequelize');
const sequelize = require('../db/database');
const Distrito = require('../modelo/distrito');
const Nacimiento = require('../modelo/nacimiento');
const Residencia = require('../modelo/residencia');



const Provincia = sequelize.define('Provincia', {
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

Nacimiento.belongsTo(Provincia, { foreignKey: 'provincia_id' });
Provincia.hasMany(Nacimiento, { foreignKey: 'provincia_id'});

Residencia.belongsTo(Provincia, { foreignKey: 'provincia_id' });
Provincia.hasMany(Residencia, { foreignKey: 'provincia_id'});

//Provincia.hasMany(Distrito, { foreignKey: 'provincia_id', sourceKey: 'id' });
module.exports = Provincia;