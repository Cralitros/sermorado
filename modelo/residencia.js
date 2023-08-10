const {DataTypes} = require('sequelize');
const sequelize = require('../db/database');
const Partidario = require('../modelo/partidario');
const Cambio = require('../modelo/cambio');

const Residencia = sequelize.define('residencia', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
    },
   /* departamento: {
        type: DataTypes.STRING(100),
        allowNull: true,
    },
    provincia: {
        type: DataTypes.STRING(100),
        allowNull: true,
    },
    distrito: {
        type: DataTypes.STRING(100),
        allowNull: true,
    },*/
    direccion: {
        type: DataTypes.TEXT,
        allowNull: true,
    },
    referencia: {
        type: DataTypes.TEXT,
        allowNull: true,
    }/*,
    partidario_dni: {
        type: DataTypes.STRING(8),
        allowNull: false,
    },*/
    
}, {
    tableName: 'residencia',
    timestamps: true, // Agregar timestamps
    createdAt: 'created_at', // Nombre de la columna para createdAt
    updatedAt: 'updated_at', // Nombre de la columna para updatedAt
})


/*Residencia.belongsTo(Partidario, {foreignKey: 'partidario_dni',targetKey: 'dni'});

Residencia.addHook('afterCreate', async (residencia, options) => {
    const usuarioResponsable = options.transaction.user; // Obtener el nombre del usuario desde la transacción
    await Cambio.create({
        tabla: 'residencia',
        accion: 'creacion',
        usuario: usuarioResponsable,
    });
});

Residencia.addHook('afterUpdate', async (residencia, options) => {
    const usuarioResponsable = options.transaction.user; // Obtener el nombre del usuario desde la transacción
    await Cambio.create({
        tabla: 'residencia',
        accion: 'actualizacion',
        usuario: usuarioResponsable,
    });
});

Residencia.addHook('afterDestroy', async (residencia, options) => {
    const usuarioResponsable = options.transaction.user; // Obtener el nombre del usuario desde la transacción
    await Cambio.create({
        tabla: 'residencia',
        accion: 'eliminacion',
        usuario: usuarioResponsable,
    });
});*/

module.exports = Residencia;