const express = require('express');
const router = express.Router();
const claveSeguraController = require('../controllers/claveseguraController');

// Ruta para crear un partidario
router.post('/clvsecure', claveSeguraController.crearClaveSegura);

// Ruta para obtener todos los partidarios
router.get('/clvsecure', claveSeguraController.obtenerClavesSeguras);

// Ruta para obtener todos los partidarios por dni
router.get('/clvsecure/:dni', claveSeguraController.obtenerClavesSegurasDNI);

// Ruta para actualizar un partidario por su DNI
router.put('/clvsecure/:dni', claveSeguraController.actualizarClaveSegura);

// Ruta para eliminar un partidario por su DNI
router.delete('/clvsecure/:dni', claveSeguraController.eliminarClaveSegura);

module.exports = router;
