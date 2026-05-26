// Controlador: Dashboard (Alertas y Reportes)
const { Product, Sale, SaleItem } = require('../models');
const sequelize = require('../config/database');

// GET /api/dashboard/low-stock - Productos con stock bajo (< 5)
exports.getLowStockProducts = async (req, res) => {
  try {
    const lowStockProducts = await Product.findAll({
      where: sequelize.where(sequelize.col('stock'), sequelize.Op.lt, 5),
      order: [['stock', 'ASC']],
    });
    res.json(lowStockProducts);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// GET /api/dashboard/sales-report - Reporte de ventas
exports.getSalesReport = async (req, res) => {
  try {
    // Total de ventas
    const salesData = await Sale.findAll({
      attributes: [
        [sequelize.fn('COUNT', sequelize.col('id')), 'totalSales'],
        [sequelize.fn('SUM', sequelize.col('totalAmount')), 'totalRevenue'],
        [sequelize.fn('SUM', sequelize.col('itemsCount')), 'totalItemsSold'],
      ],
      raw: true,
    });

    // Ventas por día (últimos 7 días)
    const salesByDay = await Sale.findAll({
      attributes: [
        [sequelize.fn('DATE', sequelize.col('createdAt')), 'date'],
        [sequelize.fn('COUNT', sequelize.col('id')), 'count'],
        [sequelize.fn('SUM', sequelize.col('totalAmount')), 'revenue'],
      ],
      where: sequelize.where(
        sequelize.fn('DATE', sequelize.col('createdAt')),
        sequelize.Op.gte,
        sequelize.literal("CURRENT_DATE - INTERVAL '7 days'")
      ),
      group: [sequelize.fn('DATE', sequelize.col('createdAt'))],
      order: [[sequelize.fn('DATE', sequelize.col('createdAt')), 'DESC']],
      raw: true,
    });

    // Productos más vendidos
    const topSellingProducts = await SaleItem.findAll({
      attributes: [
        'productId',
        [sequelize.fn('SUM', sequelize.col('quantity')), 'totalQuantitySold'],
        [sequelize.fn('SUM', sequelize.col('subtotal')), 'totalRevenue'],
      ],
      include: [{ model: Product, as: 'product', attributes: ['id', 'name', 'salePrice'] }],
      group: ['productId', 'product.id'],
      order: [[sequelize.fn('SUM', sequelize.col('quantity')), 'DESC']],
      limit: 10,
      raw: true,
      subQuery: false,
    });

    res.json({
      summary: salesData[0] || { totalSales: 0, totalRevenue: 0, totalItemsSold: 0 },
      salesByDay,
      topSellingProducts,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// GET /api/dashboard/stats - Estadísticas generales
exports.getDashboardStats = async (req, res) => {
  try {
    const stats = {
      totalProducts: await Product.count(),
      totalStock: await Product.sum('stock'),
      lowStockCount: await Product.count({
        where: sequelize.where(sequelize.col('stock'), sequelize.Op.lt, 5),
      }),
      totalSales: await Sale.count(),
      totalRevenue: await Sale.sum('totalAmount'),
    };

    res.json(stats);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
