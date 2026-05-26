// Modelo: Producto (Inventario)
const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Product = sequelize.define('Product', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  name: {
    type: DataTypes.STRING(255),
    allowNull: false,
    comment: 'Nombre de la prenda',
  },
  category: {
    type: DataTypes.ENUM('Hombre', 'Mujer', 'Accesorios'),
    allowNull: false,
    comment: 'Categoría de la prenda',
  },
  size: {
    type: DataTypes.STRING(50),
    allowNull: false,
    comment: 'Talla (XS, S, M, L, XL, etc)',
  },
  color: {
    type: DataTypes.STRING(100),
    allowNull: false,
    comment: 'Color del producto',
  },
  costPrice: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
    comment: 'Precio de compra',
  },
  salePrice: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
    comment: 'Precio de venta',
  },
  stock: {
    type: DataTypes.INTEGER,
    allowNull: false,
    defaultValue: 0,
    comment: 'Stock actual disponible',
  },
  imageUrl: {
    type: DataTypes.STRING(500),
    allowNull: true,
    comment: 'URL o ruta de la imagen del producto',
  },
  vendorId: {
    type: DataTypes.INTEGER,
    allowNull: true,
    references: {
      model: 'Vendors',
      key: 'id',
    },
    comment: 'ID del proveedor asociado',
  },
  createdAt: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW,
  },
  updatedAt: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW,
  },
}, {
  tableName: 'products',
  timestamps: true,
});

module.exports = Product;
