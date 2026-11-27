const express = require('express');
const router = express.Router();
const productoController = require('../controllers/productoController');
const authMiddleware = require('../middleware/auth');

router.get('/', authMiddleware, productoController.obtenerProductos);
router.post('/', authMiddleware, productoController.crearProducto);
router.get('/:id', authMiddleware, productoController.obtenerProductoPorId);
router.put('/:id', authMiddleware, productoController.actualizarProducto);
router.delete('/:id', authMiddleware, productoController.eliminarProducto);

module.exports = router;