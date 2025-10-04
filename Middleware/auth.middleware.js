const jwt = require('jsonwebtoken');
const SECRET = process.env.JWT_SECRET; // En producción usa variable de entorno

// Verifica que exista y sea válido el token
const verificarToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  if (!authHeader) {
    return res.status(403).json({ message: 'Token requerido' });
  }

  // Permitir "Bearer <token>" o token directo
  const token = authHeader.startsWith('Bearer ')
    ? authHeader.slice(7)
    : authHeader;

  try {
    const decoded = jwt.verify(token, SECRET);
    req.usuario = decoded; // Guardamos los datos del usuario en req
    next();
  } catch (error) {
    return res.status(401).json({ message: 'Token inválido' });
  }
};

// Verifica si el usuario tiene al menos uno de los roles permitidos
const verificarRol = (rolesPermitidos) => {
  return (req, res, next) => {
    if (!req.usuario || !req.usuario.rol) {
      return res.status(403).json({ msg: 'Acceso denegado' });
    }

    if (!rolesPermitidos.includes(req.usuario.rol)) {
      return res.status(403).json({ msg: 'Acceso denegado' });
    }

    next();
  };
};


module.exports = { verificarToken, verificarRol };
