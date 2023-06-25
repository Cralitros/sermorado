const express = require('express');
const router = express.Router();
const partidarioController = require('../controllers/partidarioController');

// Ruta para crear un partidario
router.post('/partidario', partidarioController.crearPartidario);

// Ruta para obtener un partidario
router.get('/partidario/dni/:dni', partidarioController.obtenerPartidario);

// Ruta para obtener todos los partidarios
router.get('/partidario', partidarioController.obtenerPartidarios);

// Ruta para actualizar un partidario por su DNI
router.put('/partidario/:dni', partidarioController.actualizarPartidario);

// Ruta para eliminar un partidario por su DNI
router.delete('/partidario/:dni', partidarioController.eliminarPartidario);

module.exports = router;
