const express = require('express');
const router = express.Router();
const usuarioController = require('../Controllers/usuario.controller');
const { verificarToken, verificarRol } = require('../Middleware/auth.middleware');

//  Obtener todos los usuarios
// Solo un admin puede ver la lista completa
router.get('/', verificarToken, verificarRol(['admin']), usuarioController.getAll);

//  Crear un usuario
// Cualquier usuario autenticado con rol admin puede crear
router.post('/', verificarToken, verificarRol(['admin']), usuarioController.create);

//  Actualizar un usuario por ID
// Admin puede actualizar a cualquiera
// Editor solo podría hacerlo si luego validamos que sea él mismo (opcional)
router.put('/:id', verificarToken, verificarRol(['admin']), usuarioController.update);

//  Eliminar un usuario por ID
// Solo admin puede eliminar
router.delete('/:id', verificarToken, verificarRol(['admin']), usuarioController.delete);

module.exports = router;
