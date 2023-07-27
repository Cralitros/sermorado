const express = require('express');
const router = express.Router();
const dataPartidoController = require('../controllers/datospartidoController');

// Ruta para crear un partidario
router.post('/datapartido', dataPartidoController.crearDatosPartido);

router.post('/datapartido/filtro', dataPartidoController.obtenerDatosPartidoFiltro);

// Ruta para obtener todos los partidarios
router.get('/datapartido', dataPartidoController.obtenerDatosPartido);

// Ruta para obtener todos los partidarios por dni
router.get('/datapartido/:partidario_dni', dataPartidoController.obtenerDatosPartidoDNI);

// Ruta para actualizar un partidario por su DNI
router.put('/datapartido/:dni', dataPartidoController.actualizarDatosPartido);

// Ruta para eliminar un partidario por su DNI
router.delete('/datapartido/:dni', dataPartidoController.eliminarDatosPartido);

module.exports = router;
