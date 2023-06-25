const Cambio = require('../modelo/cambio');

// Crear un cambio
async function crearCambio(req, res) {
  try {
    const { tabla, accion, usuario } = req.body;

    // Crear el cambio en la base de datos
    const cambio = await Cambio.create({
      tabla,
      accion,
      partidario_dni,
    });

    res.status(201).json(cambio);
  } catch (error) {
    console.error(error);
    res.status(500).json({ mensaje: 'Error al crear el cambio' });
  }
}

// Obtener todos los cambios
async function obtenerCambios(req, res) {
  try {
    const cambios = await Cambio.findAll();

    res.status(200).json(cambios);
  } catch (error) {
    console.error(error);
    res.status(500).json({ mensaje: 'Error al obtener los cambios' });
  }
}

module.exports = {
  crearCambio,
  obtenerCambios,
};
