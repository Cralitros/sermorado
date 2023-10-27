const Encuesta = require('../modelo/encuestas');
const { verificarToken, verificarAdmin } = require('../middlewares/autenticacion');


// Crear un registro de distrito
async function crearEncuesta(req, res) {
  try {
    // Crear el registro de distrito en la base de datos
    const encuesta = await Encuesta.create(req.body);
    res.status(201).json(encuesta);
  } catch (error) {
    console.error(error);
    res.status(500).json({ mensaje: 'Error al crear el registro de la encuesta' });
  }
}

// Actualizar un registro de nacimiento por el dni del partidario
async function actualizarEncuesta(req, res) {
  try {
    const id = req.params.id;
    // Actualizar el registro de departamento en la base de datos
    await Encuesta.update(req.body, {
      where: { id },
    });

    res.status(201).json("Se actualizo correctamente");
  } catch (error) {
    console.error(error);
    res.status(500).json({ mensaje: 'Error al actualizar el registro de la encuesta' });
  }
}

// Eliminar un registro de nacimiento por el dni del partidario
async function eliminarEncuesta(req, res) {
  try {
    const  id  = req.params.id;
    // Eliminar el registro de departamento de la base de datos
    await Encuesta.destroy({
      where: { id },
    });

    res.status(200).json({ mensaje: 'Registro de encuesta eliminado' });;
  } catch (error) {
    console.error(error);
    res.status(500).json({ mensaje: 'Error al eliminar el registro de la encuesta' });
  }
}

// Obtener todos los registros de departamento
async function obteneEncuesta(req, res) {
  try {
    console.log("ingreso");
    const encuesta = await Encuesta.findAll({
      order: [
        ['created_at', 'DESC']
      ]
       // order: [['createdAt', 'DESC']],
    });
    console.log(encuesta);
    res.status(200).json(encuesta);
  } catch (error) {
    console.log("error");
    res.status(500).json({ mensaje: 'Error al obtener los registros de la encuesta' });
  }
}

// Obtener todos los nacimiento por dni
async function obtenerEncuestaId(req, res) {
  try {
    const  id  = req.params.id;
    //const datosPartido = await DatosPartido.findAll();
    const encuesta = await Encuesta.findOne({
       where: { id } 
      });

    res.status(200).json(encuesta);
  } catch (error) {
    console.error(error);
    res.status(500).json({ mensaje: 'Error al obtener los datos de la encuesta' });
  }
}


module.exports = {
  crearEncuesta: [verificarToken, crearEncuesta],
  actualizarEncuesta: [verificarToken, actualizarEncuesta],
  eliminarEncuesta: [verificarToken, eliminarEncuesta],
  obteneEncuesta: [verificarToken, obteneEncuesta],
  obtenerEncuestaId:[verificarToken, obtenerEncuestaId]
};
