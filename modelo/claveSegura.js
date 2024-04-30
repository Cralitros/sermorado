const { DataTypes} = require('sequelize');
const sequelize = require('../db/database');
const Partidario = require('./partidario');
const Cambio = require('./cambio');

const ClaveSegura = sequelize.define('claveSegura', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
    },
    PIN: {
        type: DataTypes.TEXT,
        allowNull: true,
    },
    token: {
        type: DataTypes.TEXT,
        allowNull: true,
    },
    partidario_dni: {
        type: DataTypes.STRING(8),
        allowNull: false,
    },
}, {
    tableName: 'claveSegura',
    timestamps: true, // Agregar timestamps
    createdAt: 'created_at', // Nombre de la columna para createdAt
    updatedAt: 'updated_at', // Nombre de la columna para updatedAt
});

/*ClaveSegura.belongsTo(Partidario, {foreignKey: 'partidario_dni',targetKey: 'dni'});

ClaveSegura.addHook('afterCreate', async (claveSegura, options) => {
    const usuarioResponsable = options.transaction.user; // Obtener el nombre del usuario desde la transacción
    await Cambio.create({
        tabla: 'claveSegura',
        accion: 'creacion',
        usuario: usuarioResponsable,
    });
});

ClaveSegura.addHook('afterUpdate', async (claveSegura, options) => {
    const usuarioResponsable = options.transaction.user; // Obtener el nombre del usuario desde la transacción
    await Cambio.create({
        tabla: 'claveSegura',
        accion: 'actualizacion',
        usuario: usuarioResponsable,
    });
});

ClaveSegura.addHook('afterDestroy', async (claveSegura, options) => {
    const usuarioResponsable = options.transaction.user; // Obtener el nombre del usuario desde la transacción
    await Cambio.create({
        tabla: 'claveSegura',
        accion: 'eliminacion',
        usuario: usuarioResponsable,
    });
});*/

module.exports = ClaveSegura;