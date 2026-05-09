import express from 'express';
import ticketRoutes from './routes/ticketRoutes.js';

const app = express();

// Middleware para parsear JSON
app.use(express.json());

// Rutas
app.use('/tickets', ticketRoutes);

// Ruta base para verificar que el servidor corre
app.get('/', (req, res) => {
  res.status(200).json({ 
    message: 'Sistema Inteligente de Soporte Técnico - API Funcionando',
    status: 'online'
  });
});

export default app;
