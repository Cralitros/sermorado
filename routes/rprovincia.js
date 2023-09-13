const express = require('express');
const router = express.Router();
const provinciaController = require('../controllers/provinciaController');

// Ruta para crear un partidario
router.post('/provincia', provinciaController.crearProvincia);

// Ruta para obtener todos los partidarios
router.get('/provincia', provinciaController.obtenerProvincia);

// Ruta para obtener todos los partidarios por dni
router.get('/provincia/:id', provinciaController.obtenerProvinciaId);

// Ruta para obtener todos los partidarios por dni
router.get('/provincia/lista/:id', provinciaController.obtenerListaProvinciaId);

// Ruta para actualizar un partidario por su DNI
router.put('/provincia/:id', provinciaController.actualizarProvincia);

// Ruta para eliminar un partidario por su DNI
router.delete('/provincia/:id', provinciaController.eliminarProvincia);

module.exports = router;
