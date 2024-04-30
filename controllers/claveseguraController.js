const ClaveSegura = require('../modelo/claveSegura');
const Cambio = require('../modelo/cambio');
const jwt=require('jsonwebtoken')
const { verificarToken, verificarAdmin } = require('../middlewares/autenticacion');
// Crear una clave segura
async function crearClaveSegura(req, res) {
  try {
    const { usuarioResponsable } = req; // Obtener el nombre del usuario desde la solicitud

    console.log(req.body);
    const token= jwt.sign({
      "PIN":req.PIN,
      "token":req.token,
      "partidario_dni":req.partidario_dni,
      exp: Date.now()+300*1000

    },"token");

    /*let body=
    {
      PIN:token,
      partidario_dni:this.partidariomodel.partidarios.dni

    }*/
    
    req.body.PIN=token;

    // Crear la clave segura en la base de datos
    const claveSegura = await ClaveSegura.create(req.body);

    // Registrar el cambio en la tabla Cambio
    await Cambio.create({
      tabla: 'clavesegura',
      accion: 'creacion',
      partidario_dni: req.body.partidario_dni,
    });

    res.status(201).json(claveSegura);
  } catch (error) {
    console.error(error);
    res.status(500).json({ mensaje: 'Error al crear la clave segura' });
  }
}

// Actualizar una clave segura por el dni del partidario
async function actualizarClaveSegura(req, res) {
  try {
    const { usuarioResponsable } = req; // Obtener el nombre del usuario desde la solicitud
    const { partidario_dni } = req.params;

    // Actualizar la clave segura en la base de datos
    await ClaveSegura.update(req.body, {
      where: { partidario_dni },
    });

    // Registrar el cambio en la tabla Cambio
    await Cambio.create({
      tabla: 'clavesegura',
      accion: 'actualizacion',
      partidario_dni: partidario_dni,
    });

    res.sendStatus(200);
  } catch (error) {
    console.error(error);
    res.status(500).json({ mensaje: 'Error al actualizar la clave segura' });
  }
}

// Eliminar una clave segura por el dni del partidario
async function eliminarClaveSegura(req, res) {
  try {
    const { usuarioResponsable } = req; // Obtener el nombre del usuario desde la solicitud
    const  partidario_dni = req.params.dni;

    // Eliminar la clave segura de la base de datos
    await ClaveSegura.destroy({
      where: { partidario_dni },
    });

    // Registrar el cambio en la tabla Cambio
    await Cambio.create({
      tabla: 'clavesegura',
      accion: 'eliminacion',
      partidario_dni: partidario_dni,
    });

    res.status(500).json({ mensaje: 'Registro eliminado' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ mensaje: 'Error al eliminar la clave segura' });
  }
}

// Obtener todas las claves seguras
async function obtenerClavesSeguras(req, res) {
  try {
    const clavesSeguras = await ClaveSegura.findAll();

    res.status(200).json(clavesSeguras);
  } catch (error) {
    console.error(error);
    res.status(500).json({ mensaje: 'Error al obtener las claves seguras' });
  }
}

async function obtenerClavesSegurasDNI(req, res) {
  console.log("*************");
  console.log(req.params);
  console.log(req.query);
  const data=req.query;
  const partidario_dni=req.params.dni;
  
  try {
    const clavesSeguras = await ClaveSegura.findOne(
      { 
        where: { partidario_dni },
        order: [['created_at', 'DESC']]
       
      });
      console.log(clavesSeguras.dataValues);
      if(clavesSeguras.dataValues.token!=data.data){
        return res.status(200).json({
          token:false,
          mensaje:"El token ingresado no es el correcto, vuelve a generar un nuevo token."
        });
        
      }

      const tk=clavesSeguras.dataValues.PIN.split(" ")[1];
      const secret="token";
      const payload=jwt.verify(clavesSeguras.dataValues.PIN,secret);
      console.log("***********************************");
      if(Date.now()>payload.exp){
        return res.status(200).json({
          token:false,
          mensaje:"El token generado ha vencido, vuelve a generar un nuevo token."
        });
      }
      else{
        return res.status(200).json({
          token:true,
          mensaje:"Token correcto."
        });
      }

   // res.status(200).json(clavesSeguras);
  } catch (error) {
    console.error(error);
    res.status(500).json({ mensaje: 'Error al obtener las claves seguras' });
  }
}


module.exports = {
  crearClaveSegura: [verificarToken, crearClaveSegura],
  actualizarClaveSegura: [verificarToken, actualizarClaveSegura],
  eliminarClaveSegura: [verificarToken, eliminarClaveSegura],
  obtenerClavesSeguras: [verificarToken, obtenerClavesSeguras],
  obtenerClavesSegurasDNI: [verificarToken, obtenerClavesSegurasDNI],
};
