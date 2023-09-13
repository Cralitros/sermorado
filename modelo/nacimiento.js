const {DataTypes} = require('sequelize');
const sequelize = require('../db/database');
const Partidario = require('../modelo/partidario');
const Cambio = require('../modelo/cambio');
const Nacimiento = sequelize.define('nacimiento', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false
    },
  
   /* distrito: {
        type: DataTypes.STRING(45),
        allowNull: true,
    },*/
    fecha: {
        type: DataTypes.STRING(45),
        allowNull: true,
    },
    partidario_dni: {
        type: DataTypes.STRING(8),
        allowNull: false,
    },
    departamento_id:{
        type: DataTypes.INTEGER,
        allowNull: false,
    }
    
}, {
    tableName: 'nacimiento',
    timestamps: true, // Agregar timestamps
    createdAt: 'created_at', // Nombre de la columna para createdAt
    updatedAt: 'updated_at', // Nombre de la columna para updatedAt
});


// Definir la relación con la tabla 'partidario'
/*Nacimiento.belongsTo(Partidario, {foreignKey: 'partidario_dni',targetKey: 'dni'});

Nacimiento.addHook('afterCreate', async (nacimiento, options) => {
    const usuarioResponsable = options.transaction.user; // Obtener el nombre del usuario desde la transacción
    await Cambio.create({
        tabla: 'nacimiento',
        accion: 'creacion',
        usuario: usuarioResponsable,
    });
});

Nacimiento.addHook('afterUpdate', async (nacimiento, options) => {
    const usuarioResponsable = options.transaction.user; // Obtener el nombre del usuario desde la transacción
    await Cambio.create({
        tabla: 'nacimiento',
        accion: 'actualizacion',
        usuario: usuarioResponsable,
    });
});

Nacimiento.addHook('afterDestroy', async (nacimiento, options) => {
    const usuarioResponsable = options.transaction.user; // Obtener el nombre del usuario desde la transacción
    await Cambio.create({
        tabla: 'nacimiento',
        accion: 'eliminacion',
        usuario: usuarioResponsable,
    });
});*/

module.exports = Nacimiento;