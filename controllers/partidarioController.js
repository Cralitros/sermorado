const Partidario = require('../modelo/partidario');
const claveSegura = require('../modelo/claveSegura');
const datosPartido = require('../modelo/datosPartido');
const nacimiento = require('../modelo/nacimiento');
const residencia = require('../modelo/residencia');
const usuario = require('../modelo/usuario');
const { Op } = require('sequelize');



const Cambio = require('../modelo/cambio');
const {
  verificarToken,
  verificarAdmin
} = require('../middlewares/autenticacion');
const Provincia = require('../modelo/provincia');
const Usuario = require('../modelo/usuario');
const Departamento = require('../modelo/departamento');
const Distrito = require('../modelo/distrito');

// Crear un partidario
async function crearPartidario(req, res) {
  try {

    const {
      usuarioResponsable
    } = req; // Obtener el nombre del usuario desde la solicitud
    const {
      dni
    } = req.body;
    console.log({
      dni
    });
    const existeparti = await Partidario.findOne({
      where: {
        dni
      }
    });
    const partidario_dni = dni;
    //console.log(existeparti);
    if (existeparti) {
      return res.status(201).json(`Existe el usuario con dni ${req.body.dni}`);
    }
    // Obtener el último id registrado en la tabla partidario
    const ultimoPartidario = await Partidario.findOne({
      order: [
        ['id', 'DESC']
      ],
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
    const partidarios = await Partidario.findAll({
      attributes: {
        exclude: ['foto']
      },
      include: [
        datosPartido, 
        {
          model: nacimiento,
          include: [
            {
              model: Departamento,
              attributes: ['id', 'departamento', 'valor']
            },
            {
              model: Provincia,
              attributes: ['id', 'provincia', 'valor']
            },
            {
              model: Distrito,
              attributes: ['id', 'distrito', 'valor']
            },
          ],
        }, 
        {
          model:residencia,
          include: [
            {
              model: Departamento,
              attributes: ['id', 'departamento', 'valor']
            },
            {
              model: Provincia,
              attributes: ['id', 'provincia', 'valor']
            },
            {
              model: Distrito,
              attributes: ['id', 'distrito', 'valor']
            },
          ],
        }
      ],
      order: [
        ['id', 'DESC']
      ]
    });

    res.status(200).json(partidarios);
  } catch (error) {
    console.error(error);
    res.status(500).json({
      mensaje: 'Error al obtener los partidarios'
    });
  }
}

// Buscar todos los partidarios
async function obtenerPartidariosFiltro(req, res) {
  try {
    
    let campo = req.body.campo;
    let valor = req.body.valor;
    if (!campo || typeof campo !== 'string') {
      return res.status(400).json({
        mensaje: 'Campo de búsqueda no válido'
      });
    }
    var partidarios = "";
    if (!valor) {
      partidarios = await Partidario.findAll({
        
        attributes: [campo],
        group: [campo],
        order: [
          ['id', 'DESC']
        ],
        raw: true, 
        distinct: true, // Agregamos esta opción para eliminar duplicados
        
      });
      res.status(200).json(partidarios);
      
    } else {
      const partidarios = await Partidario.findAll({
        attributes: {
          include: [campo],
          exclude: ['foto']
        },
        include: [
          {datosPartido}, 
          {
            model: nacimiento,
            include: [
              {
                model: Departamento,
                attributes: ['id', 'departamento', 'valor']
              },
              {
                model: Provincia,
                attributes: ['id', 'provincia', 'valor']
              },
              {
                model: Distrito,
                attributes: ['id', 'distrito', 'valor']
              },
            ],
          },
          {
            model:residencia,
            include: [
              {
                model: Departamento,
                attributes: ['id', 'departamento', 'valor']
              },
              {
                model: Provincia,
                attributes: ['id', 'provincia', 'valor']
              },
              {
                model: Distrito,
                attributes: ['id', 'distrito', 'valor']
              },
            ],
          }
        ],
        where: {
          [campo]: {
            // Utilizamos Sequelize.Op.ne para hacer una búsqueda que no sea nula (no vacía)
            [Op.and]: [{
                [Op.ne]: null
              },
              {
                [Op.like]: `%${valor}%`
              }
            ]
          }
        },
        order: [
          ['id', 'DESC']
        ],
        distinct: true // Agregamos esta opción para eliminar duplicados
      });
      res.status(200).json(partidarios);
    }
    /*console.log("**************555*");
    res.status(200).json(partidarios);*/
  } catch (error) {
    console.error(error);
    res.status(500).json({
      mensaje: 'Error al obtener los partidarios'
    });
  }
}

// Buscar todos los partidarios
async function obtenerPartidario(req, res) {
  try {
    const dni = req.params.dni;
    const partidario = await Partidario.findOne({
      where: {
        dni
      },
      include: [
        datosPartido,  
        {
          model: nacimiento,
          include: [
            {
              model: Departamento,
              attributes: ['id', 'departamento', 'valor']
            },
            {
              model: Provincia,
              attributes: ['id', 'provincia', 'valor']
            },
            {
              model: Distrito,
              attributes: ['id', 'distrito', 'valor']
            },
          ],
        }, 
        {
          model:residencia,
          include: [
            {
              model: Departamento,
              attributes: ['id', 'departamento', 'valor']
            },
            {
              model: Provincia,
              attributes: ['id', 'provincia', 'valor']
            },
            {
              model: Distrito,
              attributes: ['id', 'distrito', 'valor']
            },
          ],
        }
      ]
    });
    //nombres, apellidos, dni, celular, sexo, gradoinstruccion,ocupacion,profesion,email,estadocivil,facebook,twitter,tiktok
    res.status(200).json(partidario);
  } catch (error) {
    console.error(error);
    res.status(500).json({
      mensaje: 'Error al obtener los partidarios'
    });
  }
}

// Actualizar un partidario por su DNI
async function actualizarPartidario(req, res) {
  try {
    const {
      usuarioResponsable
    } = req; // Obtener el nombre del usuario desde la solicitud
    const partidario_dni = req.params.dni;
    const dni = partidario_dni;


    // Actualizar el partidario en la base de datos
    await Partidario.update(req.body, {
      where: {
        dni
      },
    });

    // Registrar el cambio en la tabla Cambio
    await Cambio.create({
      tabla: 'partidario',
      accion: 'actualizacion',
      partidario_dni: partidario_dni,
    });

    res.status(200).json({
      mensaje: 'Actualizado correctamente'
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      mensaje: 'Error al actualizar el partidario'
    });
  }
}

// Eliminar un partidario por su DNI
async function eliminarPartidario(req, res) {
  try {
    const {
      usuarioResponsable
    } = req; // Obtener el nombre del usuario desde la solicitud
    const dni = req.params.dni;

    // Eliminar registros relacionados en otras tablas
    await Cambio.destroy({
      where: {
        partidario_dni: dni
      }
    });
    await claveSegura.destroy({
      where: {
        partidario_dni: dni
      }
    });
    await datosPartido.destroy({
      where: {
        partidario_dni: dni
      }
    });
    await nacimiento.destroy({
      where: {
        partidario_dni: dni
      }
    });
    await residencia.destroy({
      where: {
        partidario_dni: dni
      }
    });
    await usuario.destroy({
      where: {
        partidario_dni: dni
      }
    });


    // Eliminar el partidario de la base de datos
    await Partidario.destroy({
      where: {
        dni
      }
    });

    res.status(200).json({
      mensaje: 'Registro eliminado'
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      mensaje: 'Error al eliminar el partidario'
    });
  }
}

// Eliminar un partidario por su DNI
async function cargarImagenPartidario(req, res) {
  try {
    const imageBlob = req.body.image;
    console.log("llego imagen");
    // Find the image record based on the 'dni' value
    const image = await Partidario.findOne({
      where: {
        dni: req.body.dni
      },
      include: [
        datosPartido,  
        {
          model: nacimiento,
          include: [
            {
              model: Departamento,
              attributes: ['id', 'departamento', 'valor']
            },
            {
              model: Provincia,
              attributes: ['id', 'provincia', 'valor']
            },
            {
              model: Distrito,
              attributes: ['id', 'distrito', 'valor']
            },
          ],
        }, 
        {
          model:residencia,
          include: [
            {
              model: Departamento,
              attributes: ['id', 'departamento', 'valor']
            },
            {
              model: Provincia,
              attributes: ['id', 'provincia', 'valor']
            },
            {
              model: Distrito,
              attributes: ['id', 'distrito', 'valor']
            },
          ],
        }
      ]
    });
    console.log("salio imagen");
    console.log(image);

    if (image) {
      // Update the 'image_data' field with the new image data
      await image.update({
        foto: imageBlob
      });

      res.status(200).json({
        message: 'La imagen fue actualizada'
      });
    } else {
      res.status(404).json({
        error: 'Imagen no encontrada'
      });
    }

  } catch (error) {
    console.log(error);
    res.status(500).json({
      mensaje: 'no se pudo cargar la imagen'
    });

  }
}

/*async function cargarImagenPartidario(req, res) {
  try {
    const imageBase64 = req.body.image;
    console.log(imageBase64.split(';')[1]);
    console.log(imageBase64.split(';')[0]);
   
    
    // Find the image record based on the 'dni' value
    const image = await Partidario.findOne({ where: { dni: req.body.dni } });
    
    if (image) {
      // Convert Base64 to Blob
      try {
        let base64Image = imageBase64.split(';base64,')[1];
        console.log(base64Image);
      
        const base64data = base64Image;
        const byteCharacters = Buffer.from(base64data, 'base64').toString('binary');

      }catch(error){
        console.error(error);
      }
      

      // Convertir a Blob
      const byteArray = new Uint8Array(byteCharacters.length);
      for (let i = 0; i < byteCharacters.length; i++) {
        byteArray[i] = byteCharacters.charCodeAt(i);
      }
      const blob = new Blob([byteArray], { type: imageBase64.split(';')[0] });
      
      // Update the 'image_data' field with the new image Blob
      await image.update({ foto: blob });

      res.status(200).json({ message: 'La imagen fue actualizada' });
    } else {
      res.status(404).json({ error: 'Imagen no encontrada' });
    } 

  } catch (error) {
    res.status(500).json({ mensaje: 'No se pudo cargar la imagen' });
  }
}*/

async function obtenerImagenPartidario(req, res) {
  try {
    const dni = req.params.dni;
    console.log(dni);
    const partidario = await Partidario.findOne({
      attributes: ['foto'],
      where: {
        dni
      }
    });
    //nombres, apellidos, dni, celular, sexo, gradoinstruccion,ocupacion,profesion,email,estadocivil,facebook,twitter,tiktok
    res.status(200).json(partidario);
  } catch (error) {
    console.error(error);
    res.status(500).json({
      mensaje: 'Error al obtener los partidarios'
    });
  }
}




module.exports = {
  crearPartidario: [verificarToken, crearPartidario],
  obtenerPartidarios: [verificarToken, obtenerPartidarios],
  obtenerPartidario: [verificarToken, obtenerPartidario],
  obtenerPartidariosFiltro: [verificarToken, obtenerPartidariosFiltro],
  actualizarPartidario: [verificarToken, actualizarPartidario],
  cargarImagenPartidario: [verificarToken, cargarImagenPartidario],
  obtenerImagenPartidario: [verificarToken, obtenerImagenPartidario],
  eliminarPartidario: [verificarToken, eliminarPartidario],
};