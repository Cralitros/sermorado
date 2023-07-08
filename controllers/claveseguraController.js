const ClaveSegura = require('../modelo/claveSegura');
const Cambio = require('../modelo/cambio');
const { verificarToken, verificarAdmin } = require('../middlewares/autenticacion');
// Crear una clave segura
async function crearClaveSegura(req, res) {
  try {
    const { usuarioResponsable } = req; // Obtener el nombre del usuario desde la solicitud

    // Crear la clave segura en la base de datos
    const claveSegura = await ClaveSegura.create(req.body);

    // Registrar el cambio en la tabla Cambio
    await Cambio.create({
      tabla: 'clavesegura',
      accion: 'creacion',
      partidario_dni: partidario_dni,
    });

    res.status(201).json(claveSegura);
  } catch (error) {
    console.error(error);
    res.status(500).json({ mensaje: 'Error al crear la clave segura' });
  }
}

// Actualizar una clave segura por el dni del partidario
async function actualizarClaveSegura(req, res) {
  try {
    const { usuarioResponsable } = req; // Obtener el nombre del usuario desde la solicitud
    const { partidario_dni } = req.params;

    // Actualizar la clave segura en la base de datos
    await ClaveSegura.update(req.body, {
      where: { partidario_dni },
    });

    // Registrar el cambio en la tabla Cambio
    await Cambio.create({
      tabla: 'clavesegura',
      accion: 'actualizacion',
      partidario_dni: partidario_dni,
    });

    res.sendStatus(200);
  } catch (error) {
    console.error(error);
    res.status(500).json({ mensaje: 'Error al actualizar la clave segura' });
  }
}

// Eliminar una clave segura por el dni del partidario
async function eliminarClaveSegura(req, res) {
  try {
    const { usuarioResponsable } = req; // Obtener el nombre del usuario desde la solicitud
    const  partidario_dni = req.params.dni;

    // Eliminar la clave segura de la base de datos
    await ClaveSegura.destroy({
      where: { partidario_dni },
    });

    // Registrar el cambio en la tabla Cambio
    await Cambio.create({
      tabla: 'clavesegura',
      accion: 'eliminacion',
      partidario_dni: partidario_dni,
    });

    res.status(500).json({ mensaje: 'Registro eliminado' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ mensaje: 'Error al eliminar la clave segura' });
  }
}

// Obtener todas las claves seguras
async function obtenerClavesSeguras(req, res) {
  try {
    const clavesSeguras = await ClaveSegura.findAll();

    res.status(200).json(clavesSeguras);
  } catch (error) {
    console.error(error);
    res.status(500).json({ mensaje: 'Error al obtener las claves seguras' });
  }
}

module.exports = {
  crearClaveSegura: [verificarToken, crearClaveSegura],
  actualizarClaveSegura: [verificarToken, actualizarClaveSegura],
  eliminarClaveSegura: [verificarToken, eliminarClaveSegura],
  obtenerClavesSeguras: [verificarToken, obtenerClavesSeguras],
};
