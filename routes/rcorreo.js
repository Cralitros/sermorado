const express = require('express');
const router = express.Router();
const correoController = require('../controllers/correoController');

router.post('/envio-email', correoController.enviarCorreo);


module.exports = router;