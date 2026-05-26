// Archivo de indice para modelos - sincroniza asociaciones
const sequelize = require('../config/database');
const Product = require('./Product');
const Vendor = require('./Vendor');
const Sale = require('./Sale');
const SaleItem = require('./SaleItem');
const User = require('./User');

// Relaciones
Product.belongsTo(Vendor, { foreignKey: 'vendorId', as: 'vendor' });
Vendor.hasMany(Product, { foreignKey: 'vendorId', as: 'products' });

Sale.hasMany(SaleItem, { foreignKey: 'saleId', as: 'items' });
SaleItem.belongsTo(Sale, { foreignKey: 'saleId', as: 'sale' });

SaleItem.belongsTo(Product, { foreignKey: 'productId', as: 'product' });
Product.hasMany(SaleItem, { foreignKey: 'productId', as: 'saleItems' });

Sale.belongsTo(User, { foreignKey: 'userId', as: 'customer' });
User.hasMany(Sale, { foreignKey: 'userId', as: 'sales' });

// Sincronizar modelos con la base de datos
const syncDatabase = async () => {
  try {
    await sequelize.sync({ alter: true }); // alter: true actualiza tablas existentes sin perder datos
    console.log('✓ Modelos sincronizados con la BD');
  } catch (err) {
    console.error('✗ Error sincronizando modelos:', err);
  }
};

module.exports = {
  sequelize,
  Product,
  Vendor,
  Sale,
  SaleItem,
  User,
  syncDatabase,
};
