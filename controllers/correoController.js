const { verificarToken, verificarAdmin } = require('../middlewares/autenticacion');
const nodemailer =require('nodemailer');
const characters = "0123456789abcdefghijklmnopqrstuvwxyz";

async function generateRandomCode(size) {
  const code = "";
  for (let i = 0; i < size; i++) {
    code += characters[Math.floor(Math.random() * characters.length)];
  }
  return code;
}

async function enviarCorreo(req, res) {
    //let codigo=generateRandomCode(10);

    let body=req.body;

    let config=nodemailer.createTransport({
        host:"smtp.gmail.com",
        port:587,
        auth:{
            //user:'secretaria@democraciamorada.com',
           // pass:"!Morado2024"
            user:'secretaria@democraciamorada.com',
            pass:"owitmzqkmxpfyraf"
        }
    });

    const opciones={
        from:"programacion",
        subject:body.asunto,
        to:body.email,
        html:body.mensaje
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
  