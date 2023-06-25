const Partidario = require('./partidario');
const Usuario = require('./usuario');
const Cambio = require('./cambio');
const Nacimiento = require('./nacimiento');
const Residencia = require('./residencia');
const ClaveSegura = require('./claveSegura');
const DatosPartido = require('./datosPartido');
const sequelize = require('../db/database');

// Configura las asociaciones entre los modelos según sea necesario

// Exporta los modelos y el objeto sequelize si es necesario

module.exports = {
  Partidario,
  Usuario,
  Cambio,
  sequelize,
  Nacimiento,
  Residencia,
  ClaveSegura,
  DatosPartido,
  
};
