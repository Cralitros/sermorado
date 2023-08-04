const express = require('express');
const router = express.Router();
const usuarioController = require('../controllers/usuarioController');


// Ruta para registrar un usuario
router.post('/usuario/registro', usuarioController.crearUsuario);

// Ruta para iniciar sesión
router.post('/usuario/login', usuarioController.iniciarSesion);

router.post('/usuario/refreshtoken', usuarioController.refrescarTokenSesion);

// Ruta para obtener todos los usuarios (requiere autenticación y permisos de administrador)
router.get('/usuario', usuarioController.obtenerUsuarios);

// Ruta para obtener usuarios por dni (requiere autenticación y permisos de administrador)
router.get('/usuario/:partidario_dni', usuarioController.obtenerUsuario);

// Ruta para actualizar un usuario por su partidario_dni (requiere autenticación)
router.put('/usuario/:partidario_dni', usuarioController.actualizarUsuario);

// Ruta para actualizar contraseña de usuario por su partidario_dni (requiere autenticación)
router.put('/usuario/contrasenia/:partidario_dni', usuarioController.actualizarContraseniaUsuario);

// Ruta para eliminar un usuario por su partidario_dni (requiere autenticación y permisos de administrador)
router.delete('/usuario/:partidario_dni',  usuarioController.eliminarUsuario);

module.exports = router;

