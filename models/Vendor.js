// Modelo: Proveedor
const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Vendor = sequelize.define('Vendor', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  companyName: {
    type: DataTypes.STRING(255),
    allowNull: false,
    comment: 'Nombre de la empresa proveedora',
  },
  contactName: {
    type: DataTypes.STRING(255),
    allowNull: false,
    comment: 'Nombre del contacto',
  },
  phone: {
    type: DataTypes.STRING(20),
    allowNull: false,
    comment: 'Teléfono del proveedor',
  },
  email: {
    type: DataTypes.STRING(100),
    allowNull: false,
    comment: 'Correo electrónico',
  },
  category: {
    type: DataTypes.STRING(100),
    allowNull: false,
    comment: 'Categoría de ropa que surte (Hombre, Mujer, Accesorios, etc)',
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
  tableName: 'vendors',
  timestamps: true,
});

module.exports = Vendor;
