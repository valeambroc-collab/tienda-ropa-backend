// Inicialización del servidor
const app = require('./app');

const PORT = process.env.PORT || 5000;

const server = app.listen(PORT, () => {
  console.log(`
╔════════════════════════════════════════════╗
║  🚀 Servidor Express iniciado              ║
║  Puerto: ${PORT}                             ║
║  Ambiente: ${process.env.NODE_ENV || 'development'}               ║
║  URL: http://localhost:${PORT}              ║
╚════════════════════════════════════════════╝
  `);
});

// Manejo de desconexión
process.on('SIGINT', () => {
  console.log('\n✗ Servidor detenido');
  server.close(() => process.exit(0));
});
