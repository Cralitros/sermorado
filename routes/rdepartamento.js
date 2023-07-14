const express = require('express');
const router = express.Router();
const departamentoController = require('../controllers/departamentoController');

// Ruta para crear un partidario
router.post('/departamento', departamentoController.crearDepartamento);

// Ruta para obtener todos los partidarios
router.get('/departamento', departamentoController.obtenerDepartamentos);

// Ruta para obtener todos los partidarios por dni
router.get('/departamento/:id', departamentoController.obtenerDepartamentosId);

// Ruta para actualizar un partidario por su DNI
router.put('/departamento/:id', departamentoController.actualizarDepartamento);

// Ruta para eliminar un partidario por su DNI
router.delete('/departamento/:id', departamentoController.eliminarDepartamento);

module.exports = router;
