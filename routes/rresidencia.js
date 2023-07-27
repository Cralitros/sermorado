const express = require('express');
const router = express.Router();
const residenciaController = require('../controllers/residenciaController');

// Ruta para crear un partidario
router.post('/residencia', residenciaController.crearResidencia);

router.post('/residencia/filtro', residenciaController.obtenerResidenciasFiltro);

// Ruta para obtener todos los partidarios
router.get('/residencia', residenciaController.obtenerResidencias);

// Ruta para obtener todos los partidarios
router.get('/residencia/:partidario_dni', residenciaController.obtenerresidenciaDNI);

// Ruta para actualizar un partidario por su DNI
router.put('/residencia/:dni', residenciaController.actualizarResidencia);

// Ruta para eliminar un partidario por su DNI
router.delete('/residencia/:dni', residenciaController.eliminarResidencia);

module.exports = router;
