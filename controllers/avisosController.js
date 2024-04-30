const Aviso = require('../modelo/avisos');
const { verificarToken, verificarAdmin } = require('../middlewares/autenticacion');
const Partidario = require('../modelo/partidario');


// Crear un registro de distrito
async function crearAviso(req, res) {
  try {
    // Crear el registro de distrito en la base de datos
    console.log(req.body);
    const aviso = await Aviso.create(req.body);
    res.status(201).json(aviso);
  } catch (error) {
    console.error(error);
    res.status(500).json({ mensaje: 'Error al crear el registro de la Votacion' });
  }
}

// Actualizar un registro de nacimiento por el dni del partidario
async function actualizarAviso(req, res) {
  try {
    const id = req.params.id;
    // Actualizar el registro de departamento en la base de datos
    await Aviso.update(req.body, {
      where: { id },
    });

    res.status(201).json("Se actualizo correctamente");
  } catch (error) {
    console.error(error);
    res.status(500).json({ mensaje: 'Error al actualizar el registro de la Votacion' });
  }
}

// Eliminar un registro de nacimiento por el dni del partidario
async function eliminarAviso(req, res) {
  try {
    const  id  = req.params.id;
    // Eliminar el registro de departamento de la base de datos
    await Aviso.destroy({
      where: { id },
    });

    res.status(200).json({ mensaje: 'Registro de Votacion eliminado' });;
  } catch (error) {
    console.error(error);
    res.status(500).json({ mensaje: 'Error al eliminar el registro de la Votacion' });
  }
}

// Obtener todos los registros de departamento
async function obtenerAviso(req, res) {
  try {
    console.log("ingreso");
    const aviso = await Aviso.findAll({
      include: [ Partidario],
      order: [
        ['created_at', 'DESC']
      ]
       // order: [['createdAt', 'DESC']],
    });
    console.log(aviso);
    res.status(200).json(aviso);
  } catch (error) {
    console.log("error");
    res.status(500).json({ mensaje: 'Error al obtener los registros de la Votacion' });
  }
}

// Obtener todos los registros de departamento
async function obteneAvisoDni(req, res) {
  try {
    console.log("ingreso");
    partidario_dni=req.params.partidario_dni;
    const aviso = await Aviso.findAll({
      include: [ Partidario],
      where: { partidario_dni },
      order: [
        ['created_at', 'DESC']
      ]
       // order: [['createdAt', 'DESC']],
    });
    console.log(aviso);
    res.status(200).json(aviso);
  } catch (error) {
    console.log("error");
    res.status(500).json({ mensaje: 'Error al obtener los registros de la Votacion' });
  }
}

// Obtener todos los nacimiento por dni
async function obtenerAvisoId(req, res) {
  try {
    const  id  = req.params.id;
    //const datosPartido = await DatosPartido.findAll();
    const aviso = await Aviso.findOne({
       where: { id } 
      });

    res.status(200).json(aviso);
  } catch (error) {
    console.error(error);
    res.status(500).json({ mensaje: 'Error al obtener los datos de la Votacion' });
  }
}


module.exports = {
  crearAviso: [verificarToken, crearAviso],
  actualizarAviso: [verificarToken, actualizarAviso],
  eliminarAviso: [verificarToken, eliminarAviso],
  obteneAviso: [verificarToken, obtenerAviso],
  obtenerAvisoId:[verificarToken, obtenerAvisoId],
  obteneAvisoDni:[verificarToken, obteneAvisoDni]
};
