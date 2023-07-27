const express = require('express');
const router = express.Router();
const nacimientoController = require('../controllers/nacimientoController');

// Ruta para crear un partidario
router.post('/nacimiento', nacimientoController.crearNacimiento);

router.post('/nacimiento/filtro', nacimientoController.obtenerNacimientosFiltro);

// Ruta para obtener todos los partidarios
router.get('/nacimiento', nacimientoController.obtenerNacimientos);
//obtenernacimientoDNI

// Ruta para obtener todos los partidarios
router.get('/nacimiento/:partidario_dni', nacimientoController.obtenernacimientoDNI);

// Ruta para actualizar un partidario por su DNI
router.put('/nacimiento/:partidario_dni', nacimientoController.actualizarNacimiento);

// Ruta para eliminar un partidario por su DNI
router.delete('/nacimiento/:partidario_dni', nacimientoController.eliminarNacimiento);

module.exports = router;
