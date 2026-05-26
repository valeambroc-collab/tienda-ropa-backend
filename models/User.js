// Modelo: Usuario (Autenticación)
const { DataTypes } = require('sequelize');
const bcrypt = require('bcryptjs');
const sequelize = require('../config/database');

const User = sequelize.define('User', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  email: {
    type: DataTypes.STRING(255),
    allowNull: false,
    unique: true,
    lowercase: true,
    comment: 'Email del usuario',
  },
  password: {
    type: DataTypes.STRING(255),
    allowNull: false,
    comment: 'Contraseña encriptada',
  },
  name: {
    type: DataTypes.STRING(255),
    allowNull: false,
    comment: 'Nombre del usuario',
  },
  role: {
    type: DataTypes.ENUM('admin', 'cliente'),
    allowNull: false,
    defaultValue: 'cliente',
    comment: 'Rol del usuario (admin o cliente)',
  },
}, {
  hooks: {
    // Encriptar contraseña antes de crear
    beforeCreate: async (user) => {
      if (user.password) {
        const salt = await bcrypt.genSalt(10);
        user.password = await bcrypt.hash(user.password, salt);
      }
    },
    // Encriptar contraseña antes de actualizar si cambió
    beforeUpdate: async (user) => {
      if (user.changed('password')) {
        const salt = await bcrypt.genSalt(10);
        user.password = await bcrypt.hash(user.password, salt);
      }
    },
  },
  timestamps: true,
  underscored: false,
});

// Método para validar contraseña
User.prototype.validatePassword = async function (password) {
  return await bcrypt.compare(password, this.password);
};

module.exports = User;
