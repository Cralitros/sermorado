const { DataTypes } = require('sequelize');
const sequelize = require('../db/database');
const Usuario = require('./usuario');
const Partidario = require('./partidario');

const Cambio = sequelize.define('cambio', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  tabla: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  accion: {
    type: DataTypes.STRING,
    allowNull: false,
  },

  partidario_dni: {
    type: DataTypes.STRING(8),
    allowNull: false,
  },
}, {
  sequelize,
  modelName: 'cambio',
  tableName: 'cambio',
  timestamps: true,
  createdAt: 'created_at',
  updatedAt: 'updated_at',
});


//Cambio.belongsTo(Usuario, { foreignKey: 'usuario_id', targetKey: 'id' });

//Cambio.belongsTo(Partidario, {foreignKey: 'partidario_dni',targetKey: 'dni'});
module.exports = Cambio;
