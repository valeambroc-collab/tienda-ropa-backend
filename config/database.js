// Configuración de conexión a SQLite usando Sequelize
const { Sequelize } = require('sequelize');
const path = require('path');
require('dotenv').config();

const sequelize = new Sequelize({
  dialect: 'sqlite',
  storage: path.join(__dirname, '../database.sqlite'),
  logging: false, // Cambiar a console.log para ver queries SQL
});

// Verificar conexión a la BD
sequelize.authenticate()
  .then(() => console.log('✓ Conexión a SQLite establecida'))
  .catch((err) => console.error('✗ Error conectando a BD:', err));

module.exports = sequelize;
