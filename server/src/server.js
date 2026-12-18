import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import dotenv from 'dotenv';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { connectDB } from './config/db.js';
import apiRoutes from './routes/index.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Explicitly resolve .env from server/ and root workspace
dotenv.config({ path: path.resolve(__dirname, '../.env') });
dotenv.config({ path: path.resolve(__dirname, '../../.env') });
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Connect to MongoDB
connectDB();

// CORS setup supporting separate frontend & backend deployments
const rawClientUrls = (process.env.CLIENT_URL || '').trim();
const allowedOrigins =
  rawClientUrls && rawClientUrls !== '*'
    ? rawClientUrls.split(',').map((o) => o.trim().replace(/\/+$/, '')).filter(Boolean)
    : [];

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.length === 0) {
        return callback(null, true);
      }
      if (
        allowedOrigins.includes(origin) ||
        /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/i.test(origin)
      ) {
        return callback(null, true);
      }
      return callback(new Error(`Origin ${origin} not allowed by CORS`));
    },
    credentials: true,
  })
);

// Body parsers
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Quiet handler for socket.io polling from browser tabs/extensions
app.all('/socket.io*', (req, res) => {
  res.status(204).end();
});

if (process.env.NODE_ENV !== 'test') {
  app.use(
    morgan('dev', {
      skip: (req) => req.url && req.url.startsWith('/socket.io'),
    })
  );
}

// Serve uploaded files
const uploadsPath = path.resolve(__dirname, '..', process.env.UPLOAD_DIR || 'uploads');
if (!fs.existsSync(uploadsPath)) {
  fs.mkdirSync(uploadsPath, { recursive: true });
}
app.use('/uploads', express.static(uploadsPath));

// API base router
app.use('/api/v1', apiRoutes);

// Serve built React frontend if present locally (optional single-service mode)
const frontendDistPath = path.resolve(__dirname, '../../client/dist');
const frontendIndexPath = path.join(frontendDistPath, 'index.html');

if (fs.existsSync(frontendIndexPath)) {
  app.use(express.static(frontendDistPath));

  // SPA fallback for React Router client-side routes
  app.get('*', (req, res, next) => {
    if (req.path.startsWith('/api') || req.path.startsWith('/uploads')) {
      return next();
    }
    return res.sendFile(frontendIndexPath);
  });
} else {
  // Root route when running API-only without a built frontend bundle
  app.get('/', (req, res) => {
    res.json({
      message: 'Welcome to Heritage360 API – Ethiopian Cultural Heritage Explorer',
      version: '1.0.0',
      documentation: '/api/v1/health',
    });
  });
}

// 404 handler
app.use((req, res) => {
  res.status(404).json({ success: false, message: `Route not found: ${req.originalUrl}` });
});

// Central error handler
app.use((err, req, res, next) => {
  console.error('[Error]', err.stack || err.message);
  res.status(err.status || 500).json({
    success: false,
    message: err.message || 'Internal server error occurred.',
  });
});

app.listen(PORT, () => {
  console.log(`=================================================`);
  console.log(` Heritage360 API running on http://localhost:${PORT}`);
  console.log(` Environment: ${process.env.NODE_ENV || 'development'}`);
  console.log(` Health check: http://localhost:${PORT}/api/v1/health`);
  console.log(`=================================================`);
});

export default app;

