const express = require('express');
const app = express();
const cors = require("cors");
const bodyParser = require('body-parser');
const sequelize = require('./db/database');
var http = require('http');

const rpartidario = require('./routes/rpartidario');
const rdatospatido = require('./routes/rdatospatido');
const rnacimiento = require('./routes/rnacimiento');
const rresidencia = require('./routes/rresidencia');
const rusuario = require('./routes/rusuario');
const rclavesegura = require('./routes/rclavesegura');

const rdepartamento= require('./routes/rdepartamento');
const rprovincia=require('./routes/rprovincia');
const rdistrito=require('./routes/rdistrito');

const rcorreo=require('./routes/rcorreo');
const rencuesta=require('./routes/rencuesta');
const rvotacion=require('./routes/rvotacion');

const rresencuesta=require('./routes/rresencuesta');
const rresvotacion=require('./routes/rresvotacion');

const raviso=require('./routes/raviso');


const Modelos = require('./modelo/models');

var corsOptions = {
  origin: ["http://localhost:4200","https://democraciamorada.com/"]
};



// Inicializar Sequelize
sequelize.sync({ alter: true }) // Sincronizar los modelos con la base de datos (alter: true permite hacer cambios en la estructura de las tablas)
  .then(() => {
    console.log('Conexión exitosa con la base de datos');
  })
  .catch((error) => {
    console.error('Error al conectar con la base de datos:', error);
  });

// Agregar middleware para procesar el cuerpo de las solicitudes en formato JSON


/*app.use(express.json());
app.use(express.urlencoded({ extended: true }));*/
app.use(bodyParser.json({ limit: '50mb' }));
app.use(bodyParser.urlencoded({ extended: true, limit: '50mb' }));
app.use(cors(corsOptions));
app.get("/server/", (req, res) => {
  console.log("conectado");
  res.json({ message: "Base de datos." });
});

// Agregar las rutas
app.use('/server', rpartidario);
app.use('/server', rdatospatido);
app.use('/server', rnacimiento);
app.use('/server', rresidencia);
app.use('/server', rusuario);
app.use('/server', rclavesegura);
app.use('/server', rdepartamento);
app.use('/server', rprovincia);
app.use('/server', rdistrito);
app.use('/server', rcorreo);
app.use('/server', rencuesta);
app.use('/server', rvotacion);
app.use('/server', rresencuesta);
app.use('/server', rresvotacion);
app.use('/server', raviso);



const server = http.createServer(app);
// Puerto de escucha del servidor

const PORT = 3000;
server.listen(PORT, () => {
  console.log(`Servidor en ejecución en el puerto ${PORT}`);
});
