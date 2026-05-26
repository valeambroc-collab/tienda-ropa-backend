// Modelo: Venta (transacción de punto de venta)
const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Sale = sequelize.define('Sale', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  totalAmount: {
    type: DataTypes.DECIMAL(12, 2),
    allowNull: false,
    defaultValue: 0,
    comment: 'Monto total de la venta',
  },
  itemsCount: {
    type: DataTypes.INTEGER,
    allowNull: false,
    defaultValue: 0,
    comment: 'Cantidad total de items vendidos',
  },
  status: {
    type: DataTypes.ENUM('completed', 'pending', 'cancelled'),
    allowNull: false,
    defaultValue: 'completed',
    comment: 'Estado de la venta',
  },
  userId: {
    type: DataTypes.INTEGER,
    allowNull: true,
    references: {
      model: 'users',
      key: 'id',
    },
    comment: 'ID del cliente que realizó la compra',
  },
  customerName: {
    type: DataTypes.STRING,
    allowNull: false,
    comment: 'Nombre completo del cliente',
  },
  phone: {
    type: DataTypes.STRING,
    allowNull: false,
    comment: 'Teléfono de contacto del cliente',
  },
  address: {
    type: DataTypes.TEXT,
    allowNull: false,
    comment: 'Dirección de entrega',
  },
  department: {
    type: DataTypes.STRING,
    allowNull: false,
    comment: 'Departamento/Municipio de entrega',
  },
  notes: {
    type: DataTypes.TEXT,
    allowNull: true,
    comment: 'Notas adicionales del pedido (ej: dejar en garita)',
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
  tableName: 'sales',
  timestamps: true,
});

module.exports = Sale;
