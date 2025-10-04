const Usuario = require("../Models/usuario.model");
const bcrypt = require("bcryptjs"); // o bcrypt

// Obtener todos los usuarios
exports.getAll = async (req, res) => {
  try {
    const usuarios = await Usuario.find().sort({ creadoEn: -1 });
    res.json(usuarios);
  } catch (error) {
    console.error("Error al obtener usuarios:", error);
    res.status(500).json({ message: "Error interno del servidor" });
  }
};

exports.create = async (req, res) => {
  try {
    const { nombre, email, password, rol, activo } = req.body;

    // Validación básica
    if (!nombre || !email || !password) {
      return res
        .status(400)
        .json({ message: "nombre, email y password son obligatorios" });
    }

    // 🔹 Generar hash de la contraseña
    const salt = await bcrypt.genSalt(10);
    const passwordHasheado = await bcrypt.hash(password, salt);

    const nuevoUsuario = new Usuario({
      nombre,
      email,
      password: passwordHasheado,
      rol, // ahora es campo único
      activo,
    });

    const usuarioGuardado = await nuevoUsuario.save();

    // Opcional: no devolver el password en la respuesta
    const { password: _, ...usuarioSinPassword } = usuarioGuardado.toObject();

    res.status(201).json(usuarioSinPassword);
  } catch (error) {
    console.error("Error al crear usuario:", error);
    if (error.code === 11000) {
      // error de email duplicado
      return res.status(409).json({ message: "El email ya está registrado" });
    }
    res.status(500).json({ message: "Error interno del servidor" });
  }
};

// Actualizar un usuario
exports.update = async (req, res) => {
  try {
    const { id } = req.params;
    const { nombre, email, password, rol, activo } = req.body;
 

    if (!nombre || !email) {
      return res
        .status(400)
        .json({ message: "nombre y email son obligatorios" });
    }

    // Construimos el objeto de actualización
       const datosActualizados = { nombre, email, rol, activo };

    //  Si envía contraseña, la encriptamos
    if (password) {
      const salt = await bcrypt.genSalt(10);
      datosActualizados.password = await bcrypt.hash(password, salt);
    }

    const usuarioActualizado = await Usuario.findByIdAndUpdate(
      id,
      datosActualizados,
      { new: true, runValidators: true }
    );

    if (!usuarioActualizado) {
      return res.status(404).json({ message: "Usuario no encontrado" });
    }

    // Opcional: no devolver password
    const { password: _, ...usuarioSinPassword } =
      usuarioActualizado.toObject();

    res.json(usuarioSinPassword);
  } catch (error) {
    console.error("Error al actualizar usuario:", error);
    if (error.code === 11000) {
      return res.status(409).json({ message: "El email ya está registrado" });
    }
    res.status(500).json({ message: "Error interno del servidor" });
  }
};

// Eliminar un usuario
exports.delete = async (req, res) => {
  try {
    const { id } = req.params;

    const usuario = await Usuario.findById(id);
    if (!usuario) {
      return res.status(404).json({ message: "Usuario no encontrado" });
    }

    await Usuario.findByIdAndDelete(id);

    res.json({ message: "Usuario eliminado correctamente" });
  } catch (error) {
    console.error("Error al eliminar usuario:", error);
    res.status(500).json({ message: "Error interno del servidor" });
  }
};
