const express = require('express');
const router = express.Router();
const productoController = require('../Controllers/producto.controller');
const { verificarToken, verificarRol } = require('../Middleware/auth.middleware');

//  Obtener todos los productos
// Cualquier usuario autenticado puede ver productos
router.get('/', verificarToken, productoController.getAll);

//  Crear un producto
// Solo admin o editor pueden crear productos
router.post('/', verificarToken, verificarRol(['admin', 'editor']), productoController.create);

//  Actualizar un producto
// Admin y editor pueden actualizar
router.put('/:id', verificarToken, verificarRol(['admin', 'editor']), productoController.update);

// Eliminar un producto
// Solo admin puede eliminar
router.delete('/:id', verificarToken, verificarRol(['admin']), productoController.delete);

module.exports = router;
