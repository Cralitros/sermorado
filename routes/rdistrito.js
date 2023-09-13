const express = require('express');
const router = express.Router();
const distritoController = require('../controllers/distritoController');

// Ruta para crear un partidario
router.post('/distrito', distritoController.crearDistrito);

// Ruta para obtener todos los partidarios
router.get('/distrito', distritoController.obtenerDistrito);

// Ruta para obtener todos los partidarios por dni
router.get('/distrito/:id', distritoController.obtenerDistritoId);

// Ruta para obtener todos los partidarios por dni
router.get('/distrito/lista/:id', distritoController.obtenerListaDistritoId);

// Ruta para actualizar un partidario por su DNI
router.put('/distrito/:id', distritoController.actualizarDistrito);

// Ruta para eliminar un partidario por su DNI
router.delete('/distrito/:id', distritoController.eliminarDistrito);

module.exports = router;
