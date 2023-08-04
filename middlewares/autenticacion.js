const jwt = require('jsonwebtoken');

// Verificar token de autenticación
function verificarToken(req, res, next) {
  const token = req.header('Authorization');

  console.log(token);
  if (!token) {
    return res.status(401).json({ mensaje: 'Acceso denegado. Token de autenticación no proporcionado.' });
  }

  try {
    const decoded = jwt.verify(token, 'claveSecreta'); // Reemplaza 'secreto' con tu clave secreta

    console.log(decoded);
    req.usuario = decoded.usuario;

    next();
  } catch (error) {
    console.error(error);
    res.status(401).json({ mensaje: 'Token de autenticación inválido.',dato:0 });
  }
}

// Verificar rol de administrador
function verificarAdmin(req, res, next) {
  const { rol } = req.usuario;

  if (rol !== 'admin') {
    return res.status(403).json({ mensaje: 'Acceso denegado. Se requiere rol de administrador.' });
  }

  next();
}

module.exports = {
  verificarToken,
  verificarAdmin,
};
