const Usuario = require("../Models/usuario.model");
const jwt = require('jsonwebtoken');
const bcrypt = require("bcryptjs");

const SECRET = process.env.JWT_SECRET;
const EXPIRES_IN = process.env.JWT_EXPIRES_IN || '2h';

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Buscar usuario por email en minúsculas
    const usuario = await Usuario.findOne({ email: email.toLowerCase() });
    if (!usuario) {
      return res.status(401).json({ message: 'Credenciales inválidas' });
    }

    // Verificar contraseña
    const passwordValida = await bcrypt.compare(password, usuario.password);
    if (!passwordValida) {
      return res.status(401).json({ message: 'Credenciales inválidas' });
    }

    // Payload para el JWT (con rol único)
    const payload = {
      id: usuario._id,
      email: usuario.email,
      rol: usuario.rol
    };

    // Generar token con expiración configurable
    const token = jwt.sign(payload, SECRET, { expiresIn: EXPIRES_IN });

    // No devolver password en la respuesta
    const { password: _, ...usuarioSinPassword } = usuario.toObject();

    res.json({
      token,
      usuario: usuarioSinPassword
    });

  } catch (error) {
    console.error('Error en login:', error);
    res.status(500).json({ message: 'Error interno del servidor' });
  }
};

