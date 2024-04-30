const {
    verificarToken,
    verificarAdmin
} = require('../middlewares/autenticacion');
const Votacion = require('../modelo/votacion');
const ResVotacion = require('../modelo/resVotacion');


// Crear un registro de distrito
async function crearRespuestaVotacion(req, res) {
    try {
        // Crear el registro de distrito en la base de datos
        const resVotacion = await ResVotacion.create(req.body);
        res.status(201).json(ResVotacion);
    } catch (error) {
        console.error(error);
        res.status(500).json({
            mensaje: 'Error al crear el registro de la respuesta encuesta'
        });
    }
}


// Obtener todos los registros de departamento
async function obtenerRespuestaVotacion(req, res) {
    try {
        console.log("ingreso");
        const resVotacion = await ResVotacion.findAll({
            include: [Votacion],
            order: [
                ['created_at', 'DESC']
            ]
            // order: [['createdAt', 'DESC']],
        });
        console.log(resVotacion);
        res.status(200).json(resVotacion);
    } catch (error) {
        console.log("error");
        res.status(500).json({
            mensaje: 'Error al obtener los registros de la respuesta encuesta'
        });
    }
}


// Obtener todos los nacimiento por dni
async function obtenerRespuestaVotacionId(req, res) {
    try {
        const encuesta_id = req.params.id;
        //const datosPartido = await DatosPartido.findAll();
        const resVotacion = await ResVotacion.findAll({
            include: [Votacion],
            where: {
                encuesta_id
            }
        });

        res.status(200).json(resVotacion);
    } catch (error) {
        console.error(error);
        res.status(500).json({
            mensaje: 'Error al obtener los datos de la respuesta encuesta'
        });
    }
}

// Obtener todos los nacimiento por dni
async function obtenerRespuestaVotacionDni(req, res) {
    try {
        const partidario_dni = req.params.dni;
        //const datosPartido = await DatosPartido.findAll();
        const resVotacion = await ResVotacion.findOne({
            include: [Votacion],
            where: {
                partidario_dni
            }
        });

        res.status(200).json(resVotacion);
    } catch (error) {
        console.error(error);
        res.status(500).json({
            mensaje: 'Error al obtener los datos de la respuesta encuesta'
        });
    }
}
// Obtener todos los nacimiento por dni
async function obtenerRespuestaVotacionDniID(req, res) {
    try {
        const votacion_id = req.params.id;
        const partidario_dni = req.params.dni;
        //const datosPartido = await DatosPartido.findAll();
        const resVotacion = await ResVotacion.findOne({
            include: [Votacion],
            where: {
                votacion_id,
                partidario_dni
            }
        });

        res.status(200).json(resVotacion);
    } catch (error) {
        console.error(error);
        res.status(500).json({
            mensaje: 'Error al obtener los datos de la respuesta encuesta'
        });
    }
}


module.exports = {
    crearRespuestaVotacion: [verificarToken, crearRespuestaVotacion],
    obtenerRespuestaVotacion: [verificarToken, obtenerRespuestaVotacion],
    obtenerRespuestaVotacionId: [verificarToken, obtenerRespuestaVotacionId],
    obtenerRespuestaVotacionDni: [verificarToken, obtenerRespuestaVotacionDni],
    obtenerRespuestaVotacionDniID: [verificarToken, obtenerRespuestaVotacionDniID]
};