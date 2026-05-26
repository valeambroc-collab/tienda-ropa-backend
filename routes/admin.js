const express = require('express');
const router = express.Router();
const { User } = require('../models');

// Middleware: verificar que es admin
const requireAdmin = (req, res, next) => {
  const userId = req.session?.userId;
  if (!userId) return res.status(401).json({ error: 'No autenticado' });
  next();
};

// GET /api/admin/users - obtener todos los usuarios (solo admin)
router.get('/users', requireAdmin, async (req, res) => {
  try {
    const user = await User.findByPk(req.session.userId);
    if (user?.role !== 'admin') {
      return res.status(403).json({ error: 'Acceso denegado' });
    }

    const users = await User.findAll({
      attributes: ['id', 'name', 'email', 'role', 'createdAt'],
      order: [['createdAt', 'DESC']],
    });

    res.json(users);
  } catch (err) {
    console.error('Error obteniendo usuarios:', err);
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
