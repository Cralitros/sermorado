const express = require('express');
const router = express.Router();
const resEncuestaController = require('../controllers/resEncuestaController');

// Ruta para crear un respuesta a una encuesta
router.post('/respuesta', resEncuestaController.crearRespuestaEncuesta);

// Ruta para obtener todos las encuestas
router.get('/respuesta', resEncuestaController.obtenerRespuestaEncuesta);

// Ruta para obtener todos los encuestas por id
router.get('/respuesta/:id', resEncuestaController.obtenerRespuestaEncuestaId);

// Ruta para obtener todos las encuestas por dni
router.get('/respuesta/:dni', resEncuestaController.obtenerRespuestaEncuestaDni);

// Ruta para obtener todos las encuestas por dni y id de encuesta
router.get('/respuesta/:id/:dni', resEncuestaController.obtenerRespuestaEncuestaDniID);


module.exports = router;
