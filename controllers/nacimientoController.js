const nacimiento = require('../modelo/nacimiento');
const Cambio = require('../modelo/cambio');
const { verificarToken, verificarAdmin } = require('../middlewares/autenticacion');
const Departamento = require('../modelo/departamento');
const Provincia = require('../modelo/provincia');
const Distrito = require('../modelo/distrito');
const Nacimiento = require('../modelo/nacimiento');

// Crear un registro de nacimiento
async function crearNacimiento(req, res) {
  try {
    const { usuarioResponsable } = req; // Obtener el nombre del usuario desde la solicitud

    console.log(req.body);
    console.log(req.body.dni);
    // Crear el registro de nacimiento en la base de datos
    const nacimiento = await Nacimiento.create(req.body);

    // Registrar el cambio en la tabla Cambio
    await Cambio.create({
      tabla: 'nacimiento',
      accion: 'creacion',
      partidario_dni: req.body.partidario_dni,
    });

    res.status(201).json(nacimiento);
  } catch (error) {
    console.error(error);
    res.status(500).json({ mensaje: 'Error al crear el registro de nacimiento' });
  }
}

// Actualizar un registro de nacimiento por el dni del partidario
async function actualizarNacimiento(req, res) {
  try {
    const { usuarioResponsable } = req; // Obtener el nombre del usuario desde la solicitud
    const { partidario_dni } = req.params;

    // Actualizar el registro de nacimiento en la base de datos
    await Nacimiento.update(req.body, {
      where: { partidario_dni },
    });

    // Registrar el cambio en la tabla Cambio
    await Cambio.create({
      tabla: 'nacimiento',
      accion: 'actualizacion',
      partidario_dni: partidario_dni,
    });

    res.sendStatus(200);
  } catch (error) {
    console.error(error);
    res.status(500).json({ mensaje: 'Error al actualizar el registro de nacimiento' });
  }
}

// Eliminar un registro de nacimiento por el dni del partidario
async function eliminarNacimiento(req, res) {
  try {
    const { usuarioResponsable } = req; // Obtener el nombre del usuario desde la solicitud
    const  partidario_dni  = req.params.dni;

    // Eliminar el registro de nacimiento de la base de datos
    await Nacimiento.destroy({
      where: { partidario_dni },
    });

    // Registrar el cambio en la tabla Cambio
    await Cambio.create({
      tabla: 'nacimiento',
      accion: 'eliminacion',
      partidario_dni: partidario_dni,
    });

    res.status(200).json({ mensaje: 'Registro de nacimiento eliminado' });;
  } catch (error) {
    console.error(error);
    res.status(500).json({ mensaje: 'Error al eliminar el registro de nacimiento' });
  }
}

// Obtener todos los registros de nacimiento
async function obtenerNacimientos(req, res) {
  try {
    const nacimientos = await Nacimiento.findAll(
      {include: [
        {
          model: Departamento, // Objeto que representa el modelo Departamento
        },
        {
          model: Provincia, // Objeto que representa el modelo Provincia
        },
        {
          model: Distrito, // Objeto que representa el modelo Distrito
        },
      ],}
    );
    console.log(nacimientos);
    res.status(200).json(nacimientos);
  } catch (error) {
    console.error(error);
    res.status(500).json({ mensaje: 'Error al obtener los registros de nacimiento' });
  }
}

// Obtener todos los nacimiento por dni
async function obtenernacimientoDNI(req, res) {
  try {
    const  partidario_dni  = req.params.partidario_dni;
    //const datosPartido = await DatosPartido.findAll();
    const datosPartido = await Nacimiento.findOne(
      { 
        where: { partidario_dni },
        include: [
          {
            model: Departamento, // Objeto que representa el modelo Departamento
          },
          {
            model: Provincia, // Objeto que representa el modelo Provincia
          },
          {
            model: Distrito, // Objeto que representa el modelo Distrito
          },
        ], 
      });
      console.log(datosPartido);
    res.status(200).json(datosPartido);
  } catch (error) {
    console.error(error);
    res.status(500).json({ mensaje: 'Error al obtener los datos de partido' });
  }
}

// Obtener todos los registros de residenciapor filtro
async function obtenerNacimientosFiltro(req, res) {

  let campo = req.body.campo;
  let valor = req.body.valor;
  if (!campo || typeof campo !== 'string') {
    return res.status(400).json({
      mensaje: 'Campo de búsqueda no válido'
    });
  }
  var nacimiento = "";
  if (!valor) {
    nacimiento = await Nacimiento.findAll({
      attributes: [campo],
      group: [campo],
      order: [
        ['id', 'DESC']
      ],
      raw: true, 
      distinct: true,
      include: [
        {
          model: Departamento, // Objeto que representa el modelo Departamento
        },
        {
          model: Provincia, // Objeto que representa el modelo Provincia
        },
        {
          model: Distrito, // Objeto que representa el modelo Distrito
        },
      ],  // Agregamos esta opción para eliminar duplicados
    });
    res.status(200).json(nacimiento);
    
  } else {
    nacimiento = await Nacimiento.findAll({
      attributes: [campo],
      group: [campo],
      order: [
        ['id', 'DESC']
      ],
      raw: true, 
      distinct: true, // Agregamos esta opción para eliminar duplicados
      include: [
        {
          model: Departamento, // Objeto que representa el modelo Departamento
        },
        {
          model: Provincia, // Objeto que representa el modelo Provincia
        },
        {
          model: Distrito, // Objeto que representa el modelo Distrito
        },
      ],
    });
    res.status(200).json(nacimiento);
  }
}
module.exports = {
  crearNacimiento: [verificarToken, crearNacimiento],
  actualizarNacimiento: [verificarToken, actualizarNacimiento],
  eliminarNacimiento: [verificarToken, eliminarNacimiento],
  obtenerNacimientos: [verificarToken, obtenerNacimientos],
  obtenernacimientoDNI:[verificarToken, obtenernacimientoDNI],
  obtenerNacimientosFiltro:[verificarToken,obtenerNacimientosFiltro]
};
