const Distrito = require('../modelo/distrito');
const { verificarToken, verificarAdmin } = require('../middlewares/autenticacion');
const Provincia = require('../modelo/provincia');
const Departamento = require('../modelo/departamento');
const Nacimiento = require('../modelo/nacimiento');
const Residencia = require('../modelo/residencia');

// Crear un registro de distrito
async function crearDistrito(req, res) {
  try {
    // Crear el registro de distrito en la base de datos
    const distrito = await Distrito.create(req.body);
    res.status(201).json(distrito);
  } catch (error) {
    console.error(error);
    res.status(500).json({ mensaje: 'Error al crear el registro de distrito' });
  }
}

// Actualizar un registro de nacimiento por el dni del partidario
async function actualizarDistrito(req, res) {
  try {
    const id = req.params.id;
    // Actualizar el registro de departamento en la base de datos
    await Distrito.update(req.body, {
      where: { id },
    });

    res.status(201).json("Se actualizo correctamente");
  } catch (error) {
    console.error(error);
    res.status(500).json({ mensaje: 'Error al actualizar el registro de distrito' });
  }
}

// Eliminar un registro de nacimiento por el dni del partidario
async function eliminarDistrito(req, res) {
  try {
    const  id  = req.params.id;
    // Eliminar el registro de departamento de la base de datos
    await Distrito.destroy({
      where: { id },
    });

    res.status(200).json({ mensaje: 'Registro de distrito eliminado' });;
  } catch (error) {
    console.error(error);
    res.status(500).json({ mensaje: 'Error al eliminar el registro de distrito' });
  }
}

// Obtener todos los registros de departamento
async function obtenerDistrito(req, res) {
  try {
    const distrito = await Distrito.findAll({ include: [Provincia, Nacimiento, Residencia] });
    res.status(200).json(distrito);
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al obtener los registros de distrito' });
  }
}

// Obtener todos los nacimiento por dni
async function obtenerDistritoId(req, res) {
  try {
    const  id  = req.params.id;
    //const datosPartido = await DatosPartido.findAll();
    const distrito = await Distrito.findOne({
      include: [Provincia, Nacimiento, Residencia],
       where: { id } 
      });

    res.status(200).json(distrito);
  } catch (error) {
    console.error(error);
    res.status(500).json({ mensaje: 'Error al obtener los datos de partido' });
  }
}

// Obtener todos los nacimiento por dni
async function obtenerListaDistritoId(req, res) {
  try {
    const  id  = req.params.id;
    //const datosPartido = await DatosPartido.findAll();
    const distrito = await Distrito.findAll({
      include: [Provincia, Nacimiento, Residencia],
       where: { provincia_id:id } 
      });

    res.status(200).json(distrito);
  } catch (error) {
    console.error(error);
    res.status(500).json({ mensaje: 'Error al obtener los datos de partido' });
  }
}
module.exports = {
    crearDistrito: [verificarToken, crearDistrito],
    actualizarDistrito: [verificarToken, actualizarDistrito],
    eliminarDistrito: [verificarToken, eliminarDistrito],
    obtenerDistrito: [verificarToken, obtenerDistrito],
    obtenerDistritoId:[verificarToken, obtenerDistritoId],
    obtenerListaDistritoId:[verificarToken, obtenerListaDistritoId],
};
