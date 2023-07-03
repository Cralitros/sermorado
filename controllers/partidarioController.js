const Partidario = require('../modelo/partidario');
const Cambio = require('../modelo/cambio');
const { verificarToken, verificarAdmin } = require('../middlewares/autenticacion');

// Crear un partidario
async function crearPartidario(req, res) {
  try {

    const { usuarioResponsable } = req; // Obtener el nombre del usuario desde la solicitud

    // Obtener el último id registrado en la tabla partidario
    const ultimoPartidario = await Partidario.findOne({
      order: [['id', 'DESC']],
    });

    let nuevoId;
    if (ultimoPartidario) {
      nuevoId = ultimoPartidario.id + 1;
    } else {
      nuevoId = 1;
    }

    // Crear el partidario en la base de datos con el nuevo id
    const partidario = await Partidario.create({
      id: nuevoId,
      ...req.body,
    });

    // Registrar el cambio en la tabla Cambio
    await Cambio.create({
      tabla: 'partidario',
      accion: 'creacion',
      partidario_dni: partidario_dni,
    });

    res.status(201).json(partidario);
  } catch (error) {
    console.error(error);
    res.status(500).json({ mensaje: 'Error al crear el partidario' });
  }
}

// Buscar todos los partidarios
async function obtenerPartidarios(req, res) {
  try {
    const partidarios = await Partidario.findAll();

    res.status(200).json(partidarios);
  } catch (error) {
    console.error(error);
    res.status(500).json({ mensaje: 'Error al obtener los partidarios' });
  }
}

// Buscar todos los partidarios
async function obtenerPartidario(req, res) {
  try {

    const { dni } = req.params.dni;

    const partidario = await Partidario.findOne({ where:   dni });

    res.status(200).json(partidario);
  } catch (error) {
    console.error(error);
    res.status(500).json({ mensaje: 'Error al obtener los partidarios' });
  }
}

// Actualizar un partidario por su DNI
async function actualizarPartidario(req, res) {
  try {
    const { usuarioResponsable } = req; // Obtener el nombre del usuario desde la solicitud
    const { dni } = req.params;

    // Actualizar el partidario en la base de datos
    await Partidario.update(req.body, {
      where: { dni },
    });

    // Registrar el cambio en la tabla Cambio
    await Cambio.create({
      tabla: 'partidario',
      accion: 'actualizacion',
      partidario_dni: partidario_dni,
    });

    res.sendStatus(200);
  } catch (error) {
    console.error(error);
    res.status(500).json({ mensaje: 'Error al actualizar el partidario' });
  }
}

// Eliminar un partidario por su DNI
async function eliminarPartidario(req, res) {
  try {
    const { usuarioResponsable } = req; // Obtener el nombre del usuario desde la solicitud
    const { dni } = req.params;

    // Eliminar el partidario de la base de datos
    await Partidario.destroy({
      where: { dni },
    });

    // Registrar el cambio en la tabla Cambio
    await Cambio.create({
      tabla: 'partidario',
      accion: 'eliminacion',
      partidario_dni: partidario_dni,
    });

    res.sendStatus(200);
  } catch (error) {
    console.error(error);
    res.status(500).json({ mensaje: 'Error al eliminar el partidario' });
  }
}

module.exports = {
  crearPartidario: [verificarToken, crearPartidario],
  obtenerPartidarios: [verificarToken, obtenerPartidarios],
  obtenerPartidario: [verificarToken, obtenerPartidario],
  actualizarPartidario: [verificarToken, actualizarPartidario],
  eliminarPartidario: [verificarToken, eliminarPartidario],
};
