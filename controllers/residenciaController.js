const Residencia = require('../modelo/residencia');
const Cambio = require('../modelo/cambio');

const { verificarToken, verificarAdmin } = require('../middlewares/autenticacion');
const Departamento = require('../modelo/departamento');
const Provincia = require('../modelo/provincia');
const Distrito = require('../modelo/distrito');

// Crear un registro de residencia
async function crearResidencia(req, res) {
  try {
    const { usuarioResponsable } = req; // Obtener el nombre del usuario desde la solicitud
    

    // Crear el registro de residencia en la base de datos
    const residencia = await Residencia.create(req.body);

    // Registrar el cambio en la tabla Cambio
    await Cambio.create({
      tabla: 'residencia',
      accion: 'creacion',
      partidario_dni: req.body.partidario_dni,
    });

    res.status(201).json(residencia);
  } catch (error) {
    console.error(error);
    res.status(500).json({ mensaje: 'Error al crear el registro de residencia' });
  }
}

// Actualizar un registro de residencia por el dni del partidario
async function actualizarResidencia(req, res) {
  try {
    const { usuarioResponsable } = req; // Obtener el nombre del usuario desde la solicitud
    const { partidario_dni } = req.params;

    // Actualizar el registro de residencia en la base de datos
    await Residencia.update(req.body, {
      where: { partidario_dni },
    });

    // Registrar el cambio en la tabla Cambio
    await Cambio.create({
      tabla: 'residencia',
      accion: 'actualizacion',
      partidario_dni: partidario_dni,
    });

    res.sendStatus(200);
  } catch (error) {
    console.error(error);
    res.status(500).json({ mensaje: 'Error al actualizar el registro de residencia' });
  }
}

// Eliminar un registro de residencia por el dni del partidario
async function eliminarResidencia(req, res) {
  try {
    const { usuarioResponsable } = req; // Obtener el nombre del usuario desde la solicitud
    const  partidario_dni  = req.params.dni;

    // Eliminar el registro de residencia de la base de datos
    await Residencia.destroy({
      where: { partidario_dni }
    });

    // Registrar el cambio en la tabla Cambio
    await Cambio.create({
      tabla: 'residencia',
      accion: 'eliminacion',
      partidario_dni: partidario_dni,
    });

    res.status(200).json({ mensaje: 'Registro eliminado' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ mensaje: 'Error al eliminar el registro de residencia' });
  }
}

// Obtener todos los registros de residencia
async function obtenerResidencias(req, res) {
  try {
    const residencias = await Residencia.findAll(
      {
        include: [ Departamento, Provincia,Distrito] 
      }
    );

    console.log(residencias);
    res.status(200).json(residencias);
  } catch (error) {
    console.error(error);
    res.status(500).json({ mensaje: 'Error al obtener los registros de residencia' });
  }
}

// Obtener todos los registros de residenciapor filtro
async function obtenerResidenciasFiltro(req, res) {

    let campo = req.body.campo;
    let valor = req.body.valor;
    if (!campo || typeof campo !== 'string') {
      return res.status(400).json({
        mensaje: 'Campo de búsqueda no válido'
      });
    }
    var residencia = "";
    if (!valor) {
      residencia = await Residencia.findAll({
        attributes: [campo],
        group: [campo],
        order: [
          ['id', 'DESC']
        ],
        raw: true, 
        distinct: true, // Agregamos esta opción para eliminar duplicados
        include: [ Departamento, Provincia,Distrito] 
      });
      res.status(200).json(residencia);
      
    } else {
      residencia = await Residencia.findAll({
        attributes: [campo],
        group: [campo],
        order: [
          ['id', 'DESC']
        ],
        raw: true, 
        distinct: true, // Agregamos esta opción para eliminar duplicados
        include: [ Departamento, Provincia,Distrito] 
      });
      console.log(residencia);
      res.status(200).json(residencia);
    }
}

// Obtener todos los nacimiento por dni
async function obtenerresidenciaDNI(req, res) {
  try {
    const  partidario_dni  = req.params.partidario_dni;
    //const datosPartido = await DatosPartido.findAll();
    const datosPartido = await Residencia.findOne(
      { 
        where: { partidario_dni } ,
        include: [ Departamento, Provincia,Distrito] 
      }
    );

    console.log(datosPartido);
    res.status(200).json(datosPartido);
  } catch (error) {
    console.error(error);
    res.status(500).json({ mensaje: 'Error al obtener los datos de partido' });
  }
}

module.exports = {
  crearResidencia: [verificarToken, crearResidencia],
  actualizarResidencia: [verificarToken, actualizarResidencia],
  eliminarResidencia: [verificarToken, eliminarResidencia],
  obtenerResidencias: [verificarToken, obtenerResidencias],
  obtenerresidenciaDNI: [verificarToken, obtenerresidenciaDNI],
  obtenerResidenciasFiltro:[verificarToken,obtenerResidenciasFiltro]
};
