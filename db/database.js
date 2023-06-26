const { Sequelize } = require('sequelize');

const sequelize = new Sequelize('pmorado', 'prueba', 'prueba', {
  host: 'localhost',
  port:3306,
  dialect: 'mysql'
});

module.exports = sequelize;
