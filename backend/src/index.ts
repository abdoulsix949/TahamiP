import express, { Application } from 'express';
import cors from 'cors';
import { config } from './config/env';
import prisma from './config/database';
import { errorHandler, notFound } from './middlewares/error.middleware';

// Routes
import authRoutes from './routes/auth.routes';
import coachRoutes from './routes/coach.routes';
import coacheeRoutes from './routes/coachee.routes';
import sessionRoutes from './routes/session.routes';
import contentRoutes from './routes/content.routes';

const app: Application = express();

// Middlewares
app.use(cors({
  origin: config.cors.origin,
  credentials: true,
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'API Tahami Coach - Bienvenue !',
    version: '1.0.0',
  });
});

app.use('/api/auth', authRoutes);
app.use('/api/coach', coachRoutes);
app.use('/api/coachees', coacheeRoutes);
app.use('/api/sessions', sessionRoutes);
app.use('/api/contents', contentRoutes);

// Error handling
app.use(notFound);
app.use(errorHandler);

// Start server
const PORT = config.port;

const startServer = async () => {
  try {
    // Test database connection
    await prisma.$connect();
    console.log('✅ Base de données connectée avec succès');

    app.listen(PORT, () => {
      console.log(`🚀 Serveur démarré sur le port ${PORT}`);
      console.log(`📍 URL: http://localhost:${PORT}`);
      console.log(`🌍 Environnement: ${config.nodeEnv}`);
    });
  } catch (error) {
    console.error('❌ Erreur lors du démarrage du serveur:', error);
    process.exit(1);
  }
};

// Graceful shutdown
process.on('SIGINT', async () => {
  await prisma.$disconnect();
  console.log('\n👋 Serveur arrêté proprement');
  process.exit(0);
});

process.on('SIGTERM', async () => {
  await prisma.$disconnect();
  console.log('\n👋 Serveur arrêté proprement');
  process.exit(0);
});

startServer();

export default app;
