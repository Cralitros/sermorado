const {DataTypes} = require('sequelize');
const sequelize = require('../db/database');
const Provincia = require('../modelo/provincia');
const Nacimiento = require('../modelo/nacimiento');
const Residencia = require('../modelo/residencia');

const Departamento = sequelize.define('Departamento', {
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


Nacimiento.belongsTo(Departamento, { foreignKey: 'departamento_id' });
Departamento.hasMany(Nacimiento, { foreignKey: 'departamento_id'});

Residencia.belongsTo(Departamento, { foreignKey: 'departamento_id' });
Departamento.hasMany(Residencia, { foreignKey: 'departamento_id'});

/*Nacimiento.belongsTo(Departamento, { foreignKey: 'departamento_nacimiento_id' });
Departamento.hasMany(Nacimiento, { foreignKey: 'departamento_id' });*/

//Departamento.hasMany(Provincia, { foreignKey: 'departamento_id', sourceKey: 'id' });

module.exports = Departamento;