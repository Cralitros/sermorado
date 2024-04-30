const express = require('express');
const router = express.Router();
const avisosController = require('../controllers/avisosController');

// Ruta para crear un partidario
router.post('/aviso', avisosController.crearAviso);

//router.post('/aviso/filtro', avisosController.obteneAviso);

// Ruta para obtener todos los partidarios
router.get('/aviso', avisosController.obteneAviso);

router.get('/aviso/:partidario_dni', avisosController.obteneAvisoDni);

// Ruta para obtener todos los partidarios por dni
//router.get('/aviso/:partidario_dni', avisosController.obtenerDatosPartidoDNI);

// Ruta para actualizar un partidario por su DNI
router.put('/aviso/:id', avisosController.actualizarAviso);

// Ruta para eliminar un partidario por su DNI
router.delete('/aviso/:id', avisosController.eliminarAviso);

module.exports = router;
