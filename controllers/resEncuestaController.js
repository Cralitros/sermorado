const {
    verificarToken,
    verificarAdmin
} = require('../middlewares/autenticacion');
const Encuesta = require('../modelo/encuestas');
const ResEncuesta = require('../modelo/resEncuesta');


// Crear un registro de distrito
async function crearRespuestaEncuesta(req, res) {
    try {
        // Crear el registro de distrito en la base de datos
        const resencuesta = await ResEncuesta.create(req.body);
        res.status(201).json(resencuesta);
    } catch (error) {
        console.error(error);
        res.status(500).json({
            mensaje: 'Error al crear el registro de la respuesta encuesta'
        });
    }
}


// Obtener todos los registros de departamento
async function obtenerRespuestaEncuesta(req, res) {
    try {
        console.log("ingreso");
        const resencuesta = await ResEncuesta.findAll({
            include: [Encuesta],
            order: [
                ['created_at', 'DESC']
            ]
            // order: [['createdAt', 'DESC']],
        });
        console.log(resencuesta);
        res.status(200).json(resencuesta);
    } catch (error) {
        console.log("error");
        res.status(500).json({
            mensaje: 'Error al obtener los registros de la respuesta encuesta'
        });
    }
}


// Obtener todos los nacimiento por dni
async function obtenerRespuestaEncuestaId(req, res) {
    try {
        const encuesta_id = req.params.id;
        //const datosPartido = await DatosPartido.findAll();
        const resencuesta = await ResEncuesta.findAll({
            include: [Encuesta],
            where: {
                encuesta_id
            }
        });

        res.status(200).json(resencuesta);
    } catch (error) {
        console.error(error);
        res.status(500).json({
            mensaje: 'Error al obtener los datos de la respuesta encuesta'
        });
    }
}

// Obtener todos los nacimiento por dni
async function obtenerRespuestaEncuestaDni(req, res) {
    try {
        const partidario_dni = req.params.dni;
        //const datosPartido = await DatosPartido.findAll();
        const resencuesta = await ResEncuesta.findOne({
            include: [Encuesta],
            where: {
                partidario_dni
            }
        });

        res.status(200).json(resencuesta);
    } catch (error) {
        console.error(error);
        res.status(500).json({
            mensaje: 'Error al obtener los datos de la respuesta encuesta'
        });
    }
}
// Obtener todos los nacimiento por dni
async function obtenerRespuestaEncuestaDniID(req, res) {
    try {
        const encuesta_id = req.params.id;
        const partidario_dni = req.params.dni;
        //const datosPartido = await DatosPartido.findAll();
        const resencuesta = await ResEncuesta.findOne({
            include: [Encuesta],
            where: {
                encuesta_id,
                partidario_dni
            }
        });

        res.status(200).json(resencuesta);
    } catch (error) {
        console.error(error);
        res.status(500).json({
            mensaje: 'Error al obtener los datos de la respuesta encuesta'
        });
    }
}


module.exports = {
    crearRespuestaEncuesta: [verificarToken, crearRespuestaEncuesta],
    obtenerRespuestaEncuesta: [verificarToken, obtenerRespuestaEncuesta],
    obtenerRespuestaEncuestaId: [verificarToken, obtenerRespuestaEncuestaId],
    obtenerRespuestaEncuestaDni: [verificarToken, obtenerRespuestaEncuestaDni],
    obtenerRespuestaEncuestaDniID: [verificarToken, obtenerRespuestaEncuestaDniID]
};