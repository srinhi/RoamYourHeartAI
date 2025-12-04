// src/index.ts
import express from 'express';
import cors from 'cors';
import routeRouter from './api/routes';

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Health check endpoint
app.get('/health', (_req, res) => {
  res.json({ 
    status: 'ok', 
    timestamp: new Date().toISOString(),
    service: 'RoamYourHeartAI Backend'
  });
});

// API routes
app.use('/api', routeRouter);

// 404 handler
app.use((_req, res) => {
  res.status(404).json({ 
    success: false, 
    error: 'Route not found' 
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`\n${'='.repeat(50)}`);
  console.log(`🚀 RoamYourHeartAI Backend Server`);
  console.log(`${'='.repeat(50)}`);
  console.log(`🌐 Server running on http://localhost:${PORT}`);
  console.log(`💚 Health check: http://localhost:${PORT}/health`);
  console.log(`🗺️  Generate route: POST http://localhost:${PORT}/api/generate-route`);
  console.log(`${'='.repeat(50)}\n`);
});
