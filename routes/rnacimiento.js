const express = require('express');
const router = express.Router();
const nacimientoController = require('../controllers/nacimientoController');

// Ruta para crear un partidario
router.post('/nacimiento', nacimientoController.crearNacimiento);

// Ruta para obtener todos los partidarios
router.get('/nacimiento', nacimientoController.obtenerNacimientos);

// Ruta para actualizar un partidario por su DNI
router.put('/nacimiento/:dni', nacimientoController.actualizarNacimiento);

// Ruta para eliminar un partidario por su DNI
router.delete('/nacimiento/:dni', nacimientoController.eliminarNacimiento);

module.exports = router;
