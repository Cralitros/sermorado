const {DataTypes} = require('sequelize');
const sequelize = require('../db/database');
const Partidario = require('./partidario');
const Cambio = require('./cambio');
const resEncuesta = require('../modelo/resEncuesta');

const Usuario = sequelize.define('usuario', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
    allowNull: false
  },
  usuario: {
    type: DataTypes.STRING(100),
    allowNull: true
  },
  pass: {
    type: DataTypes.STRING(100),
    allowNull: true
  },
  rol: {
    type: DataTypes.STRING(60),
    allowNull: true
  },
  partidario_dni: {
    type: DataTypes.STRING(8),
    allowNull: false
  }
}, {
  tableName: 'usuario',
  timestamps: true, // Agregar timestamps
  createdAt: 'created_at', // Nombre de la columna para createdAt
  updatedAt: 'updated_at', // Nombre de la columna para updatedAt
});


/*Usuario.addHook('afterCreate', async (usuario, options) => {
  console.log("1111111");
  const usuarioResponsable = options.transaction; // Obtener el nombre del usuario desde la transacción
  console.log(usuario);
  console.log(usuario.transaction);
  console.log(options);
  console.log("actualizacion");
  console.log(usuario.dataValues.id);
  await Cambio.create({
    tabla: 'usuario',
    accion: 'creacion',
    usuario: usuario.dataValues.id,
  });
});

Usuario.addHook('afterUpdate', async (usuario, options) => {
  const usuarioResponsable = options.transaction.user; // Obtener el nombre del usuario desde la transacción
  await Cambio.create({
    tabla: 'usuario',
    accion: 'actualizacion',
    usuario: usuarioResponsable,
  });
});

Usuario.addHook('afterDestroy', async (usuario, options) => {
  const usuarioResponsable = options.transaction.user; // Obtener el nombre del usuario desde la transacción
  await Cambio.create({
    tabla: 'usuario',
    accion: 'eliminacion',
    usuario: usuarioResponsable,
  });
});
*/

module.exports = Usuario;