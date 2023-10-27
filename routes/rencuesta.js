const express = require('express');
const router = express.Router();
const encuestaController = require('../controllers/encuestaController');

// Ruta para crear un partidario
router.post('/encuesta', encuestaController.crearEncuesta);

// Ruta para obtener todos los partidarios
router.get('/encuesta', encuestaController.obteneEncuesta);

// Ruta para obtener todos los partidarios por dni
router.get('/encuesta/:id', encuestaController.obtenerEncuestaId);

// Ruta para obtener todos los partidarios por dni
//router.get('/distrito/lista/:id', encuestaController.obtenerListaDistritoId);

// Ruta para actualizar un partidario por su DNI
router.put('/encuesta/:id', encuestaController.actualizarEncuesta);

// Ruta para eliminar un partidario por su DNI
router.delete('/encuesta/:id', encuestaController.eliminarEncuesta);

module.exports = router;
