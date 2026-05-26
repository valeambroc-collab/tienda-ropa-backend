// Modelo: Detalle de Venta (items individuales de cada venta)
const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const SaleItem = sequelize.define('SaleItem', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  saleId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'sales',
      key: 'id',
    },
    comment: 'ID de la venta asociada',
  },
  productId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'products',
      key: 'id',
    },
    comment: 'ID del producto vendido',
  },
  quantity: {
    type: DataTypes.INTEGER,
    allowNull: false,
    comment: 'Cantidad de unidades vendidas',
  },
  unitPrice: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
    comment: 'Precio unitario al momento de la venta',
  },
  subtotal: {
    type: DataTypes.DECIMAL(12, 2),
    allowNull: false,
    comment: 'Subtotal del item (cantidad * unitPrice)',
  },
  createdAt: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW,
  },
}, {
  tableName: 'sale_items',
  timestamps: false,
});

module.exports = SaleItem;
