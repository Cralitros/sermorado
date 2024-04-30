const express = require('express');
const router = express.Router();
const resVotacionController = require('../controllers/resVotacionController');

// Ruta para crear un respuesta a una encuesta
router.post('/respuestavot', resVotacionController.crearRespuestaVotacion);

// Ruta para obtener todos las encuestas
router.get('/respuestavot', resVotacionController.obtenerRespuestaVotacion);

// Ruta para obtener todos los encuestas por id
router.get('/respuestavot/:id', resVotacionController.obtenerRespuestaVotacionId);

// Ruta para obtener todos las encuestas por dni
router.get('/respuestavot/:dni', resVotacionController.obtenerRespuestaVotacionDni);

// Ruta para obtener todos las encuestas por dni y id de encuesta
router.get('/respuestavot/:id/:dni', resVotacionController.obtenerRespuestaVotacionDniID);


module.exports = router;
