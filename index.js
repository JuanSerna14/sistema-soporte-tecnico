import app from './backend/app.js';

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`\n🚀 Servidor corriendo exitosamente`);
  console.log(`📍 URL: http://localhost:${PORT}`);
  console.log(`📁 Endpoint de tickets: http://localhost:${PORT}/tickets\n`);
});
