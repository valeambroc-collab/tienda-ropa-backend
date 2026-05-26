// Rutas: Dashboard (Alertas y Reportes)
const express = require('express');
const router = express.Router();
const dashboardController = require('../controllers/dashboardController');

// Rutas del dashboard
router.get('/low-stock', dashboardController.getLowStockProducts);
router.get('/sales-report', dashboardController.getSalesReport);
router.get('/stats', dashboardController.getDashboardStats);

module.exports = router;
