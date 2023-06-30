const express = require('express');
const app = express();
const cors = require("cors");
const sequelize = require('./db/database');
var http = require('http');

const rpartidario = require('./routes/rpartidario');
const rdatospatido = require('./routes/rdatospatido');
const rnacimiento = require('./routes/rnacimiento');
const rresidencia = require('./routes/rresidencia');
const rusuario = require('./routes/rusuario');
const rclavesegura = require('./routes/rclavesegura');

const Modelos = require('./modelo/models');

var corsOptions = {
  origin: ["http://localhost:4200","http://192.168.1.12:4200",
  "https://democraciamorada.com/","https://democraciamorada.com",
  "https://democraciamorada.com/server","https://intranetmorada.com/","http://intranetmorada.com"]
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


app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors(corsOptions));
app.get("/server/", (req, res) => {
  console.log("conectado");
  res.json({ message: "Base de datos." });
});

// Agregar las rutas
app.use('/server/', rpartidario);
app.use('/server/', rdatospatido);
app.use('/server/', rnacimiento);
app.use('/server/', rresidencia);
app.use('/server/', rusuario);
app.use('/server/', rclavesegura);


const server = http.createServer(app);
// Puerto de escucha del servidor

const PORT = 3000;
server.listen(PORT, () => {
  console.log(`Servidor en ejecución en el puerto ${PORT}`);
});
