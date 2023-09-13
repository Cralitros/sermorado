const {DataTypes} = require('sequelize');
const sequelize = require('../db/database');
const Partidario = require('./partidario');
const Cambio = require('./cambio');
const DatosPartido = sequelize.define('datospartido', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
    },
    idmorada: {
        type: DataTypes.STRING(45),
        allowNull: true,
    },
    estado: {
        type: DataTypes.STRING(45),
        allowNull: true,
    },
    condicion: {
        type: DataTypes.STRING(45),
        allowNull: true,
    },
    afiliado:{
        type: DataTypes.STRING(45),
        allowNull: true,
    },
    comite:{
        type: DataTypes.STRING(45),
        allowNull: true,
    },
    directivo:{
        type: DataTypes.STRING(45),
        allowNull: true,
    },
    partidario_dni: {
        type: DataTypes.STRING(8),
        allowNull: false,
    },
}, {
    tableName: 'datosPartido',
    timestamps: true, // Agregar timestamps
    createdAt: 'created_at', // Nombre de la columna para createdAt
    updatedAt: 'updated_at', // Nombre de la columna para updatedAt
});

/*DatosPartido.belongsTo(Partidario, {foreignKey: 'partidario_dni',targetKey: 'dni'});

DatosPartido.addHook('afterCreate', async (datosPartido, options) => {
    const usuarioResponsable = options.transaction.user; // Obtener el nombre del usuario desde la transacción
    await Cambio.create({
        tabla: 'datosPartido',
        accion: 'creacion',
        usuario: usuarioResponsable,
    });
});

DatosPartido.addHook('afterUpdate', async (datosPartido, options) => {
    const usuarioResponsable = options.transaction.user; // Obtener el nombre del usuario desde la transacción
    await Cambio.create({
        tabla: 'datosPartido',
        accion: 'actualizacion',
        usuario: usuarioResponsable,
    });
});

DatosPartido.addHook('afterDestroy', async (datosPartido, options) => {
    const usuarioResponsable = options.transaction.user; // Obtener el nombre del usuario desde la transacción
    await Cambio.create({
        tabla: 'datosPartido',
        accion: 'eliminacion',
        usuario: usuarioResponsable,
    });
});*/

module.exports = DatosPartido;