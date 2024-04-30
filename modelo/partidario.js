const {DataTypes,Model} = require('sequelize');
const sequelize = require('../db/database');
const Cambio = require('./cambio');
const Usuario = require('./usuario');
const claveSegura = require('../modelo/claveSegura');
const datosPartido = require('../modelo/datosPartido');
const nacimiento = require('../modelo/nacimiento');
const residencia = require('../modelo/residencia');
const resEncuesta = require('../modelo/resEncuesta');
const resVotacion = require('../modelo/resVotacion');
const avisos = require('../modelo/avisos');


const Partidario = sequelize.define('partidario', {
    id: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    nombres: {
        type: DataTypes.STRING(200),
        allowNull: true
    },
    apellidos: {
        type: DataTypes.STRING(200),
        allowNull: true
    },
    dni: {
        type: DataTypes.STRING(8),
        primaryKey: true,
        unique: true,
        allowNull: false
    },
    celular: {
        type: DataTypes.STRING(20),
        allowNull: true
    },
    sexo: {
        type: DataTypes.STRING(20),
        allowNull: true
    },
    gradoinstruccion: {
        type: DataTypes.STRING(100),
        allowNull: true
    },
    ocupacion: {
        type: DataTypes.STRING(100),
        allowNull: true
    },
    profesion: {
        type: DataTypes.STRING(100),
        allowNull: true
    },
    email: {
        type: DataTypes.STRING(100),
        allowNull: true,
    },
    estadocivil: {
        type: DataTypes.STRING(100),
        allowNull: true
    },
    foto: {
        type: DataTypes.TEXT('long'),
        allowNull: true
    },
    facebook: {
        type: DataTypes.TEXT,
        allowNull: true
    },
    twitter: {
        type: DataTypes.TEXT,
        allowNull: true
    },
    tiktok: {
        type: DataTypes.TEXT,
        allowNull: true
    }
}, {
    tableName: 'partidario',
    timestamps: true, // Agregar timestamps
    createdAt: 'created_at', // Nombre de la columna para createdAt
    updatedAt: 'updated_at', // Nombre de la columna para updatedAt
});


    /*  claveSegura 
datosPartido
nacimiento 
residencia 
usuario */
/*
Partidario.hasMany(Usuario, { foreignKey: 'partidario_dni', sourceKey: 'dni' });
Partidario.hasMany(Cambio, { foreignKey: 'partidario_dni', sourceKey: 'dni' });
Cambio.belongsTo(Partidario, { foreignKey: 'partidario_dni' });

Partidario.hasMany(datosPartido, { foreignKey: 'partidario_dni', sourceKey: 'dni' });
datosPartido.belongsTo(Partidario, { foreignKey: 'partidario_dni' });

Partidario.hasMany(claveSegura, { foreignKey: 'partidario_dni', sourceKey: 'dni' });
claveSegura.belongsTo(Partidario, { foreignKey: 'partidario_dni' });

Partidario.hasMany(nacimiento, { foreignKey: 'partidario_dni', sourceKey: 'dni' });
nacimiento.belongsTo(Partidario, { foreignKey: 'partidario_dni' });

Partidario.hasMany(residencia, { foreignKey: 'partidario_dni', sourceKey: 'dni' });
residencia.belongsTo(Partidario, { foreignKey: 'partidario_dni' });
*/

Usuario.belongsTo(Partidario, { foreignKey: 'partidario_dni' });
Partidario.hasMany(Usuario, { foreignKey: 'partidario_dni'});

Cambio.belongsTo(Partidario, { foreignKey: 'partidario_dni' });
Partidario.hasMany(Cambio, { foreignKey: 'partidario_dni' });

datosPartido.belongsTo(Partidario, { foreignKey: 'partidario_dni' });
Partidario.hasMany(datosPartido, { foreignKey: 'partidario_dni' });

claveSegura.belongsTo(Partidario, { foreignKey: 'partidario_dni' });
Partidario.hasMany(claveSegura, { foreignKey: 'partidario_dni'});

nacimiento.belongsTo(Partidario, { foreignKey: 'partidario_dni' });
Partidario.hasMany(nacimiento, { foreignKey: 'partidario_dni' });

residencia.belongsTo(Partidario, { foreignKey: 'partidario_dni' });
Partidario.hasMany(residencia, { foreignKey: 'partidario_dni' });

resEncuesta.belongsTo(Partidario, { foreignKey: 'partidario_dni' });
Partidario.hasMany(resEncuesta, { foreignKey: 'partidario_dni' });

resVotacion.belongsTo(Partidario, { foreignKey: 'partidario_dni' });
Partidario.hasMany(resVotacion, { foreignKey: 'partidario_dni' });

avisos.belongsTo(Partidario, { foreignKey: 'partidario_dni' });
Partidario.hasMany(avisos, { foreignKey: 'partidario_dni' });

module.exports = Partidario;