const express = require('express');
const router = express.Router();
const votacionController = require('../controllers/votacionController');

// Ruta para crear un partidario
router.post('/votacion', votacionController.crearVotacion);

// Ruta para obtener todos los partidarios
router.get('/votacion', votacionController.obteneVotacion);

// Ruta para obtener todos los partidarios por dni
router.get('/votacion/:id', votacionController.obtenerVotacionId);

// Ruta para obtener todos los partidarios por dni
//router.get('/distrito/lista/:id', VotacionController.obtenerListaDistritoId);

// Ruta para actualizar un partidario por su DNI
router.put('/votacion/:id', votacionController.actualizarVotacion);

// Ruta para eliminar un partidario por su DNI
router.delete('/votacion/:id', votacionController.eliminarVotacion);

module.exports = router;
