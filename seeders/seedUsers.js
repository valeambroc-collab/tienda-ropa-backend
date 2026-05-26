const { User } = require('../models');

// Solo crear usuario administrador automáticamente
const adminUser = { name: 'Administrador', email: 'admin@tienda.com', password: 'admin123', role: 'admin' };

const seedUsers = async () => {
  try {
    const exists = await User.findOne({ where: { email: adminUser.email } });
    if (!exists) {
      await User.create(adminUser);
      console.log(`✓ ${adminUser.name} (${adminUser.email}) creado`);
    } else {
      console.log(`✓ Admin ya existe (${adminUser.email})`);
    }
    console.log('✓ Base de datos inicializada');
  } catch (err) {
    console.error('✗ Error en seeder:', err.message);
  }
};

module.exports = seedUsers;
