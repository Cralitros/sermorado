const { verificarToken, verificarAdmin } = require('../middlewares/autenticacion');
const nodemailer =require('nodemailer');

async function enviarCorreo(req, res) {
    let body=req.body;

    let config=nodemailer.createTransport({
        host:"smtp.gmail.com",
        port:587,
        auth:{
            user:'dbjahbvb+plusaddress@bh8912.banahosting.com',
            pass:"glB9TOh9!Nv0.7"
        }
    });

    const opciones={
        from:"programacion",
        subject:body.asunto,
        to:body.email,
        text:body.mensaje
    };

    config.sendMail(opciones, function(error, result){
        if(error) return res.json({ok:false, msg:error});
        return res.json({
            ok:true,
            msg:result
        })
    })
}

module.exports = {
    enviarCorreo: [verificarToken, enviarCorreo],
};
  