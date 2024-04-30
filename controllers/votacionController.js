const Votacion = require('../modelo/votacion');
const { verificarToken, verificarAdmin } = require('../middlewares/autenticacion');


// Crear un registro de distrito
async function crearVotacion(req, res) {
  try {
    // Crear el registro de distrito en la base de datos
    console.log(req.body);
    const votacion = await Votacion.create(req.body);
    res.status(201).json(votacion);
  } catch (error) {
    console.error(error);
    res.status(500).json({ mensaje: 'Error al crear el registro de la Votacion' });
  }
}

// Actualizar un registro de nacimiento por el dni del partidario
async function actualizarVotacion(req, res) {
  try {
    const id = req.params.id;
    // Actualizar el registro de departamento en la base de datos
    await Votacion.update(req.body, {
      where: { id },
    });

    res.status(201).json("Se actualizo correctamente");
  } catch (error) {
    console.error(error);
    res.status(500).json({ mensaje: 'Error al actualizar el registro de la Votacion' });
  }
}

// Eliminar un registro de nacimiento por el dni del partidario
async function eliminarVotacion(req, res) {
  try {
    const  id  = req.params.id;
    // Eliminar el registro de departamento de la base de datos
    await Votacion.destroy({
      where: { id },
    });

    res.status(200).json({ mensaje: 'Registro de Votacion eliminado' });;
  } catch (error) {
    console.error(error);
    res.status(500).json({ mensaje: 'Error al eliminar el registro de la Votacion' });
  }
}

// Obtener todos los registros de departamento
async function obteneVotacion(req, res) {
  try {
    console.log("ingreso");
    const votacion = await Votacion.findAll({
      order: [
        ['created_at', 'DESC']
      ]
       // order: [['createdAt', 'DESC']],
    });
    console.log(votacion);
    res.status(200).json(votacion);
  } catch (error) {
    console.log("error");
    res.status(500).json({ mensaje: 'Error al obtener los registros de la Votacion' });
  }
}

// Obtener todos los nacimiento por dni
async function obtenerVotacionId(req, res) {
  try {
    const  id  = req.params.id;
    //const datosPartido = await DatosPartido.findAll();
    const votacion = await Votacion.findOne({
       where: { id } 
      });

    res.status(200).json(votacion);
  } catch (error) {
    console.error(error);
    res.status(500).json({ mensaje: 'Error al obtener los datos de la Votacion' });
  }
}


module.exports = {
  crearVotacion: [verificarToken, crearVotacion],
  actualizarVotacion: [verificarToken, actualizarVotacion],
  eliminarVotacion: [verificarToken, eliminarVotacion],
  obteneVotacion: [verificarToken, obteneVotacion],
  obtenerVotacionId:[verificarToken, obtenerVotacionId]
};
