const Departamento = require('../modelo/departamento');
const { verificarToken, verificarAdmin } = require('../middlewares/autenticacion');
const Nacimiento = require('../modelo/nacimiento');
const Residencia = require('../modelo/residencia');

// Crear un registro de nacimiento
async function crearDepartamento(req, res) {
  try {
    // Crear el registro de departamento en la base de datos
    const departamento = await Departamento.create(req.body);
    res.status(201).json(departamento);
  } catch (error) {
    console.error(error);
    res.status(500).json({ mensaje: 'Error al crear el registro de departamento' });
  }
}

// Actualizar un registro de nacimiento por el dni del partidario
async function actualizarDepartamento(req, res) {
  try {
    const id = req.params.id;
    // Actualizar el registro de departamento en la base de datos
    await Departamento.update(req.body, {
      where: { id },
    });

    res.status(201).json("Se actualizo correctamente");
  } catch (error) {
    console.error(error);
    res.status(500).json({ mensaje: 'Error al actualizar el registro de departamento' });
  }
}

// Eliminar un registro de nacimiento por el dni del partidario
async function eliminarDepartamento(req, res) {
  try {
    const  id  = req.params.id;
    // Eliminar el registro de departamento de la base de datos
    await Departamento.destroy({
      where: { id },
    });

    res.status(200).json({ mensaje: 'Registro de departamento eliminado' });;
  } catch (error) {
    console.error(error);
    res.status(500).json({ mensaje: 'Error al eliminar el registro de departamento' });
  }
}

// Obtener todos los registros de departamento
async function obtenerDepartamentos(req, res) {
  try {
    const departamentos = await Departamento.findAll(
      {
        include: [ Nacimiento, Residencia],
      }
    );
    res.status(200).json(departamentos);
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al obtener los registros de departamento' });
  }
}

// Obtener todos los nacimiento por dni
async function obtenerDepartamentosId(req, res) {
  try {
    const  id  = req.params.id;
    //const datosPartido = await DatosPartido.findAll();
    const departamento = await Departamento.findOne({ include: [ Nacimiento, Residencia],where: { id } });

    res.status(200).json(departamento);
  } catch (error) {
    console.error(error);
    res.status(500).json({ mensaje: 'Error al obtener los datos de partido' });
  }
}
module.exports = {
    crearDepartamento: [verificarToken, crearDepartamento],
    actualizarDepartamento: [verificarToken, actualizarDepartamento],
    eliminarDepartamento: [verificarToken, eliminarDepartamento],
    obtenerDepartamentos: [verificarToken, obtenerDepartamentos],
    obtenerDepartamentosId:[verificarToken, obtenerDepartamentosId],
};
