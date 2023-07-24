const express = require('express');
const router = express.Router();
const partidarioController = require('../controllers/partidarioController');

// Ruta para crear un partidario
router.post('/partidario', partidarioController.crearPartidario);

// Ruta para obtener un partidario
router.get('/partidario/dni/:dni', partidarioController.obtenerPartidario);

// Ruta para obtener un partidario
router.get('/partidario/imagen/:dni', partidarioController.obtenerImagenPartidario);

// Ruta para obtener un campo de partidario por filtro
router.post('/partidario/filtro', partidarioController.obtenerPartidariosFiltro);

// Ruta para obtener todos los partidarios
router.get('/partidario', partidarioController.obtenerPartidarios);

// Ruta para actualizar un partidario por su DNI
router.put('/partidario/:dni', partidarioController.actualizarPartidario);

// Ruta para actualizar imagen de un partidario por su DNI 
router.put('/partidario/imagen/uploadimage', partidarioController.cargarImagenPartidario);


// Ruta para eliminar un partidario por su DNI
router.delete('/partidario/:dni', partidarioController.eliminarPartidario);

module.exports = router;
