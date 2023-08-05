const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const Usuario = require('../modelo/usuario');
const Cambio = require('../modelo/cambio');

const {
  verificarToken,
  verificarAdmin
} = require('../middlewares/autenticacion');

const SECRET_KEY = 'claveSecreta'; // Reemplaza esto con una clave secreta segura en producción
const REFRESH_SECRET_KEY = 'claveSecretaRefresco'; // Reemplaza esto con otra clave secreta para el token de refresco


// Iniciar sesión
async function iniciarSesion(req, res) {
  try {
    const {
      usuario,
      pass
    } = req.body;

    console.log("inicio sesion");
    console.log(req.body);
    // Verificar si el usuario existe
    const usuarioExistente = await Usuario.findOne({
      where: {
        usuario
      }
    });
    console.log(usuarioExistente);
    if (!usuarioExistente) {
      return res.status(404).json({
        mensaje: 'El usuario no existe'
      });
    }

    // Verificar la contraseña
    const contraseniaValida = await bcrypt.compare(pass, usuarioExistente.pass);
    if (!contraseniaValida) {
      return res.status(401).json({
        mensaje: 'Contraseña incorrecta'
      });
    }

    // Generar el token de autenticación
    const token = jwt.sign({id: usuarioExistente.id,usuario: usuarioExistente.usuario}, SECRET_KEY, {expiresIn: '2m' });
    const refresh = jwt.sign({id: usuarioExistente.id,usuario: usuarioExistente.usuario}, REFRESH_SECRET_KEY, {expiresIn: '1h' });

    res.status(200).json({
      token: token,
      refresh: refresh,
      dni: usuarioExistente.partidario_dni,
      rol: usuarioExistente.rol
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      mensaje: 'Error al iniciar sesión'
    });
  }
}
async function refrescarTokenSesion(req, res) {
  const usuario  = req.body.usuario;
  //const refreshToken = req.body.refreshToken;

  console.log("inicio sesion");
  console.log(req.body);
  // Verificar si el usuario existe
  const usuarioExistente = await Usuario.findOne({
    where: {
      usuario
    }
  });
  console.log(usuarioExistente);
  if (!usuarioExistente) {
    return res.status(404).json({
      mensaje: 'El usuario no existe'
    });
  }
  const token = jwt.sign({id: usuarioExistente.id,usuario: usuarioExistente.usuario}, SECRET_KEY, {expiresIn: '2m' });
  const refresh = jwt.sign({id: usuarioExistente.id,usuario: usuarioExistente.usuario }, REFRESH_SECRET_KEY, { expiresIn: '1h' });

  res.json({
    token: token,
    refresh: refresh,
    dni: usuarioExistente.partidario_dni,
    rol: usuarioExistente.rol
  });
  /*jwt.verify(refreshToken, REFRESH_SECRET_KEY, (err, user) => {
    if (err) {
      return res.sendStatus(403); // El token de refresco es inválido
    }

    // Generar un nuevo par de tokens
    const token = jwt.sign({id: usuarioExistente.id,usuario: usuarioExistente.usuario}, SECRET_KEY, {expiresIn: '2m' });
    const refresh = jwt.sign({id: usuarioExistente.id,usuario: usuarioExistente.usuario }, REFRESH_SECRET_KEY, { expiresIn: '1h' });

    // Actualizar el token de refresco en la base de datos (ejemplo)
    // savedRefreshToken = newRefreshToken;

    res.json({
      token: token,
      refresh: refresh,
      dni: usuarioExistente.partidario_dni,
      rol: usuarioExistente.rol
    });
  });*/
}

// Crear un usuario
async function crearUsuario(req, res) {
  try {
    // const { usuarioResponsable } = req; // Obtener el nombre del usuario desde la solicitud
    const {
      usuario,
      pass,
      rol,
      partidario_dni
    } = req.body;
    console.log(req.body);
    /*const pass=req.body.pass;
    const usuario=req.body.usuario;
    const rol=req.body.rol;
    const partidario_dni=req.body.partidario_dni;*/

    //console.log(req);
    // Cifrar la contraseña
    const hashedPassword = await bcrypt.hash(pass, 10);

    // Crear el usuario en la base de datos
    const nuevoUsuario = await Usuario.create({
      usuario,
      pass: hashedPassword,
      rol,
      partidario_dni,
    });

    console.log(nuevoUsuario);

    // Registrar el cambio en la tabla Cambio
    await Cambio.create({
      tabla: 'usuario',
      accion: 'creacion',
      partidario_dni: partidario_dni,
    });

    res.status(201).json(nuevoUsuario);
  } catch (error) {
    console.error(error);
    res.status(500).json({
      mensaje: 'Error al crear el usuario'
    });
  }
}

// Actualizar un usuario por su partidario_dni
async function actualizarUsuario(req, res) {
  try {
    const {
      usuario,
      pass,
      rol,
      partidario_dni
    } = req.body;
    const hashedPassword = await bcrypt.hash(pass, 10);

    const {
      usuarioResponsable
    } = req; // Obtener el nombre del usuario desde la solicitud
    //const partidario_dni  = req.params.partidario_dni;
    // const { usuario, rol } = req.body;

    // Actualizar el usuario en la base de datos
    await Usuario.update({
      usuario,
      pass: hashedPassword,
      rol,
      partidario_dni,
    }, {
      where: {
        partidario_dni
      }
    });

    // Registrar el cambio en la tabla Cambio
    await Cambio.create({
      tabla: 'usuario',
      accion: 'actualizacion',
      partidario_dni: partidario_dni,
    });

    res.status(200).json("Usuario actualizado");
  } catch (error) {
    console.error(error);
    res.status(500).json({
      mensaje: 'Error al actualizar el usuario'
    });
  }
}

// Actualizar la contraseña de un usuario por su partidario_dni
async function actualizarContraseniaUsuario(req, res) {
  try {
    const {
      usuarioResponsable
    } = req; // Obtener el nombre del usuario desde la solicitud
    const {
      partidario_dni
    } = req.params;
    const {
      pass
    } = req.body;
    console.log("partidario", partidario_dni);
    console.log(req.body);
    console.log("pass", pass);

    // Cifrar la nueva contraseña
    const hashedPassword = await bcrypt.hash(pass, 10);

    // Actualizar la contraseña del usuario en la base de datos
    await Usuario.update({
      pass: hashedPassword
    }, {
      where: {
        partidario_dni
      }
    });

    // Registrar el cambio en la tabla Cambio
    await Cambio.create({
      tabla: 'usuario',
      accion: 'actualizacion_contraseña',
      partidario_dni: partidario_dni,
    });

    // const token = jwt.sign({ id: usuarioExistente.id, usuario: usuarioExistente.usuario}, 'claveSecreta');

    console.log("aca");
    res.status(200).json({
      mensaje: "correcto"
    });
  } catch (error) {

    console.error(error);
    res.status(500).json({
      mensaje: 'Error al actualizar la contraseña del usuario'
    });
  }
}

// Eliminar un usuario por su partidario_dni
async function eliminarUsuario(req, res) {
  try {
    const {
      usuarioResponsable
    } = req; // Obtener el nombre del usuario desde la solicitud
    const partidario_dni = req.params.dni;

    // Eliminar el usuario de la base de datos
    await Usuario.destroy({
      where: {
        partidario_dni
      }
    });

    // Registrar el cambio en la tabla Cambio
    await Cambio.create({
      tabla: 'usuario',
      accion: 'eliminacion',
      partidario_dni: partidario_dni,
    });

    res.status(200).json({
      mensaje: 'Registro eliminado'
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      mensaje: 'Error al eliminar el usuario'
    });
  }
}

// Obtener todos los usuarios
async function obtenerUsuarios(req, res) {
  try {
    const usuarios = await Usuario.findAll();

    res.status(200).json(usuarios);
  } catch (error) {
    console.error(error);
    res.status(500).json({
      mensaje: 'Error al obtener los usuarios'
    });
  }
}

// Obtener usuario por dni
async function obtenerUsuario(req, res) {
  try {

    const partidario_dni = req.params.partidario_dni;
    const usuarioExistente = await Usuario.findOne({
      where: {
        partidario_dni
      }
    });


    res.status(200).json(usuarioExistente);
  } catch (error) {
    console.error(error);
    res.status(500).json({
      mensaje: 'Error al obtener los usuarios'
    });
  }
}

module.exports = {
  crearUsuario,
  actualizarUsuario: [verificarToken, actualizarUsuario],
  actualizarContraseniaUsuario: [verificarToken, actualizarContraseniaUsuario],
  eliminarUsuario: [verificarToken, verificarAdmin, eliminarUsuario],
  obtenerUsuarios: [verificarToken, verificarAdmin, obtenerUsuarios],
  obtenerUsuario: [verificarToken, obtenerUsuario],
  refrescarTokenSesion,
  iniciarSesion,
};