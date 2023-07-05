const Partidario = require('../modelo/partidario');
const Cambio = require('../modelo/cambio');
const { verificarToken, verificarAdmin } = require('../middlewares/autenticacion');

// Crear un partidario
async function crearPartidario(req, res) {
  try {

    const { usuarioResponsable } = req; // Obtener el nombre del usuario desde la solicitud
    const  {dni}  = req.body;
    console.log({dni});
    const existeparti = await Partidario.findOne({ where:  {dni} });
    const partidario_dni=dni;
    //console.log(existeparti);
    if(existeparti){
      return res.status(201).json( `Existe el usuario con dni ${req.body.dni}`);
    }
    // Obtener el último id registrado en la tabla partidario
    const ultimoPartidario = await Partidario.findOne({
      order: [['id', 'DESC']],
    });
    console.log(ultimoPartidario);

    let nuevoId;
    if (ultimoPartidario) {
      nuevoId = ultimoPartidario.id + 1;
    } else {
      nuevoId = 1;
    }
    console.log("medio ");
    // Crear el partidario en la base de datos con el nuevo id
    console.log(nuevoId);
    console.log(req.body);
    console.log("fin medio");
    const partidario = await Partidario.create({
      id: nuevoId,
      ...req.body,
    });
    console.log("fin ");
    // Registrar el cambio en la tabla Cambio
    await Cambio.create({
      tabla: 'partidario',
      accion: 'creacion',
      partidario_dni: partidario_dni,
    });
    console.log("fin data ");

    res.status(201).json(partidario);
  } catch (error) {
    const error2 = error.errors || [];
    console.error(error2.length > 0 ? error2[0].message : error.message);
  }
}

// Buscar todos los partidarios
async function obtenerPartidarios(req, res) {
  try {
    const partidarios = await Partidario.findAll( {order: [['id', 'DESC']]} );

    res.status(200).json(partidarios);
  } catch (error) {
    console.error(error);
    res.status(500).json({ mensaje: 'Error al obtener los partidarios' });
  }
}

// Buscar todos los partidarios
async function obtenerPartidario(req, res) {
  try {

    const  dni  = req.params.dni;
    console.log(req.params.dni);
    console.log("partidario");
    console.log(dni);
    console.log({dni});
    
    const partidario = await Partidario.findOne({ where:   {dni} });
    console.log(partidario);

    res.status(200).json(partidario);
  } catch (error) {
    console.error(error);
    res.status(500).json({ mensaje: 'Error al obtener los partidarios' });
  }
}

// Actualizar un partidario por su DNI
async function actualizarPartidario(req, res) {
  try {
    const { usuarioResponsable } = req; // Obtener el nombre del usuario desde la solicitud
    const { dni } = req.params;

    // Actualizar el partidario en la base de datos
    await Partidario.update(req.body, {
      where: { dni },
    });

    // Registrar el cambio en la tabla Cambio
    await Cambio.create({
      tabla: 'partidario',
      accion: 'actualizacion',
      partidario_dni: partidario_dni,
    });

    res.sendStatus(200);
  } catch (error) {
    console.error(error);
    res.status(500).json({ mensaje: 'Error al actualizar el partidario' });
  }
}

// Eliminar un partidario por su DNI
async function eliminarPartidario(req, res) {
  try {
    const { usuarioResponsable } = req; // Obtener el nombre del usuario desde la solicitud
    const { dni } = req.params;

    // Eliminar el partidario de la base de datos
    await Partidario.destroy({
      where: { dni },
    });

    // Registrar el cambio en la tabla Cambio
    await Cambio.create({
      tabla: 'partidario',
      accion: 'eliminacion',
      partidario_dni: partidario_dni,
    });

    res.sendStatus(200);
  } catch (error) {
    console.error(error);
    res.status(500).json({ mensaje: 'Error al eliminar el partidario' });
  }
}

// Eliminar un partidario por su DNI
async function cargarImagenPartidario(req, res) {
  try {
    console.log("*********************************");
    console.log(req.body);
    const imageBlob  = req.body.image;
    console.log(req.body.dni );
    // Find the image record based on the 'dni' value
    const image = await Partidario.findOne({ where: { dni: req.body.dni } });
   
    console.log("*********************************2222222");
    if (image) {
      // Update the 'image_data' field with the new image data
      await image.update({ foto: imageBlob  });

      res.status(200).json({ message: 'La imagen fue actualizada' });
    } else {
      res.status(404).json({ error: 'Imagen no encontrada' });
    } 

  } catch (error) {
    console.error(error);
    res.status(500).json({ mensaje: 'no se pudo cargar la imagen' });
    
  }
}


module.exports = {
  crearPartidario: [verificarToken, crearPartidario],
  obtenerPartidarios: [verificarToken, obtenerPartidarios],
  obtenerPartidario: [verificarToken, obtenerPartidario],
  actualizarPartidario: [verificarToken, actualizarPartidario],
  cargarImagenPartidario: [verificarToken, cargarImagenPartidario],
  eliminarPartidario: [verificarToken, eliminarPartidario],
};
