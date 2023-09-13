const Provincia = require('../modelo/provincia');
const Departamento = require('../modelo/departamento');
const { verificarToken, verificarAdmin } = require('../middlewares/autenticacion');
const Nacimiento = require('../modelo/nacimiento');
const Residencia = require('../modelo/residencia');

// Crear un registro de distrito
async function crearProvincia(req, res) {
  try {
    // Crear el registro de distrito en la base de datos
    const provincia = await Provincia.create(req.body);
    res.status(201).json(provincia);
  } catch (error) {
    console.error(error);
    res.status(500).json({ mensaje: 'Error al crear el registro de provincia' });
  }
}

// Actualizar un registro de nacimiento por el dni del partidario
async function actualizarProvincia(req, res) {
  try {
    const id = req.params.id;
    // Actualizar el registro de departamento en la base de datos
    await Provincia.update(req.body, {
      where: { id },
    });

    res.status(201).json("Se actualizo correctamente");
  } catch (error) {
    console.error(error);
    res.status(500).json({ mensaje: 'Error al actualizar el registro de provincia' });
  }
}

// Eliminar un registro de nacimiento por el dni del partidario
async function eliminarProvincia(req, res) {
  try {
    const  id  = req.params.id;
    // Eliminar el registro de departamento de la base de datos
    await Provincia.destroy({
      where: { id },
    });

    res.status(200).json({ mensaje: 'Registro de provincia eliminado' });;
  } catch (error) {
    console.error(error);
    res.status(500).json({ mensaje: 'Error al eliminar el registro de provincia' });
  }
}

// Obtener todos los registros de departamento
async function obtenerProvincia(req, res) {
  try {
    //const provincia = await Provincia.findAll();
    console.log("obtener todo");
    //const provincia = await Provincia.findAll();
    const provincia= await Provincia.findAll({ include: [Departamento,Nacimiento, Residencia] });
  
    res.status(200).json(provincia);
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al obtener los registros de provincia' });
  }
}

// Obtener todos los nacimiento por dni
async function obtenerProvinciaId(req, res) {
  try {
    const  id  = req.params.id;
    //const datosPartido = await DatosPartido.findAll();
    const provincia = await Provincia.findOne({ 
      include: [Departamento,Nacimiento, Residencia],
      where: { departamento_id:id }
     });

    res.status(200).json(provincia);
  } catch (error) {
    console.error(error);
    res.status(500).json({ mensaje: 'Error al obtener los datos de partido' });
  }
}

// Obtener todos los nacimiento por dni
async function obtenerListaProvinciaId(req, res) {
  try {
    const  id  = req.params.id;
    
    console.log(id);
    //const datosPartido = await DatosPartido.findAll();
    const provincia = await Provincia.findAll({ 
      include: [Departamento,Nacimiento, Residencia],
      where: { departamento_id:id }
     });

    res.status(200).json(provincia);
  } catch (error) {
    console.error(error);
    res.status(500).json({ mensaje: 'Error al obtener los datos de partido' });
  }
}

module.exports = {
    crearProvincia: [verificarToken, crearProvincia],
    actualizarProvincia: [verificarToken, actualizarProvincia],
    eliminarProvincia: [verificarToken, eliminarProvincia],
    obtenerProvincia: [verificarToken, obtenerProvincia],
    obtenerProvinciaId:[verificarToken, obtenerProvinciaId],
    obtenerListaProvinciaId:[verificarToken, obtenerListaProvinciaId],
};
