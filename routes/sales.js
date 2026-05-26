// Rutas: Ventas (Punto de Venta)
const express = require('express');
const router = express.Router();
const salesController = require('../controllers/salesController');

// Middleware para verificar sesión (opcional, pero ayuda a capturar userId)
const captureUserId = (req, res, next) => {
  // Si hay sesión activa, el userId estará disponible
  next();
};

// Rutas de ventas
router.post('/', captureUserId, salesController.createSale);
router.get('/', salesController.getAllSales);
router.get('/:id', salesController.getSaleById);

module.exports = router;
