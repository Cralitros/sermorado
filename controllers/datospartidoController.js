const DatosPartido = require('../modelo/datosPartido');
const Cambio = require('../modelo/cambio');
const { verificarToken, verificarAdmin } = require('../middlewares/autenticacion');

// Crear datos de partido
async function crearDatosPartido(req, res) {
  try {
    console.log(req.body);
    const { usuarioResponsable } = req; // Obtener el nombre del usuario desde la solicitud
    let partidario_dni=req.body.partidario_dni
    // Crear los datos de partido en la base de datos
    const datosPartido = await DatosPartido.create(req.body);

    // Registrar el cambio en la tabla Cambio
    await Cambio.create({
      tabla: 'datospartido',
      accion: 'creacion',
      partidario_dni: partidario_dni,
    });

    res.status(201).json(datosPartido);
  } catch (error) {
    console.error(error);
    res.status(500).json({ mensaje: 'Error al crear los datos de partido' });
  }
}

// Actualizar datos de partido por el dni del partidario
async function actualizarDatosPartido(req, res) {
  try {
    const { usuarioResponsable } = req; // Obtener el nombre del usuario desde la solicitud
    const  partidario_dni  = req.params.dni;


    // Actualizar los datos de partido en la base de datos
    await DatosPartido.update(req.body, {
      where: { partidario_dni },
    });

    // Registrar el cambio en la tabla Cambio
    await Cambio.create({
      tabla: 'datospartido',
      accion: 'actualizacion',
      partidario_dni: partidario_dni,
    });

    res.status(200).json({ mensaje: 'Datos partidario actualizado correctamente' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ mensaje: 'Error al actualizar los datos de partido' });
  }
}

// Eliminar datos de partido por el dni del partidario
async function eliminarDatosPartido(req, res) {
  try {
    const { usuarioResponsable } = req; // Obtener el nombre del usuario desde la solicitud
    const  partidario_dni  = req.params.dni;

    // Eliminar los datos de partido de la base de datos
    await DatosPartido.destroy({
      where: { partidario_dni },
    });

    // Registrar el cambio en la tabla Cambio
    await Cambio.create({
      tabla: 'datospartido',
      accion: 'eliminacion',
      partidario_dni: partidario_dni,
    });

    res.status(200).json({ mensaje: 'Datos partidario eliminado correctamente' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ mensaje: 'Error al eliminar los datos de partido' });
  }
}

// Obtener todos los datos de partido
async function obtenerDatosPartido(req, res) {
  try {
    const datosPartido = await DatosPartido.findAll();

    res.status(200).json(datosPartido);
  } catch (error) {
    console.error(error);
    res.status(500).json({ mensaje: 'Error al obtener los datos de partido' });
  }
}

// Obtener todos los datos de partido por dni
async function obtenerDatosPartidoDNI(req, res) {
  try {
    const  partidario_dni  = req.params.partidario_dni;
    //const datosPartido = await DatosPartido.findAll();
    const datosPartido = await DatosPartido.findOne({ where: { partidario_dni } });

    res.status(200).json(datosPartido);
  } catch (error) {
    console.error(error);
    res.status(500).json({ mensaje: 'Error al obtener los datos de partido' });
  }
}

async function obtenerDatosPartidoFiltro(req, res) {

  let campo = req.body.campo;
  let valor = req.body.valor;
  if (!campo || typeof campo !== 'string') {
    return res.status(400).json({
      mensaje: 'Campo de búsqueda no válido'
    });
  }
  var datospartido = "";
  if (!valor) {
    datospartido = await DatosPartido.findAll({
      attributes: [campo],
      group: [campo],
      order: [
        ['id', 'DESC']
      ],
      raw: true, 
      distinct: true // Agregamos esta opción para eliminar duplicados
    });
    res.status(200).json(datospartido);
    
  } else {
    datospartido = await DatosPartido.findAll({
      attributes: [campo],
      group: [campo],
      order: [
        ['id', 'DESC']
      ],
      raw: true, 
      distinct: true // Agregamos esta opción para eliminar duplicados
    });
    res.status(200).json(datospartido);
  }
}

module.exports = {
  crearDatosPartido: [verificarToken, crearDatosPartido],
  actualizarDatosPartido: [verificarToken, actualizarDatosPartido],
  eliminarDatosPartido: [verificarToken, eliminarDatosPartido],
  obtenerDatosPartido: [verificarToken, obtenerDatosPartido],
  obtenerDatosPartidoDNI:[verificarToken, obtenerDatosPartidoDNI],
  obtenerDatosPartidoFiltro:[verificarToken,obtenerDatosPartidoFiltro]
};
