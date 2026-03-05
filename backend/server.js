/**
 * ──────────────────────────────────────────────────────────────
 * Mr.Dr. Backend — Express Server
 * ──────────────────────────────────────────────────────────────
 *
 * Entry point for the application.
 *
 *  • Loads environment variables (.env)
 *  • Connects to MongoDB
 *  • Configures middleware (CORS, JSON parsing)
 *  • Mounts API route groups
 *  • Global error handler
 *  • Starts HTTP listener
 *
 * Author: Mr.Dr. by GS
 */

// ── 1. Environment ──────────────────────────────────────────
const path = require('path');
const dotenv = require('dotenv');
dotenv.config({ path: path.join(__dirname, '.env') });

const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');

// ── 2. Initialise Express App ───────────────────────────────
const app = express();

// ── 3. Connect to MongoDB ───────────────────────────────────
connectDB();

// ── 4. Core Middleware ──────────────────────────────────────
//   CORS — allow the React frontend (any localhost port)
app.use(
  cors({
    origin: function (origin, callback) {
      // Allow requests with no origin (curl, Postman, server-to-server)
      if (!origin) return callback(null, true);
      // Allow any localhost origin (handles port changes from Vite)
      if (/^https?:\/\/localhost(:\d+)?$/.test(origin)) {
        return callback(null, true);
      }
      // Also allow CLIENT_URL from .env
      if (process.env.CLIENT_URL && origin === process.env.CLIENT_URL) {
        return callback(null, true);
      }
      callback(new Error('Not allowed by CORS'));
    },
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  })
);

//   JSON body parser — 10 MB limit for medical payloads
app.use(express.json({ limit: '10mb' }));

//   URL-encoded form data
app.use(express.urlencoded({ extended: true }));

// ── 5. Request Logger (development only) ────────────────────
if (process.env.NODE_ENV === 'development') {
  app.use((req, _res, next) => {
    console.log(`${req.method}  ${req.originalUrl}`);
    next();
  });
}

// ── 6. Health-Check Endpoint ────────────────────────────────
app.get('/', (_req, res) => {
  res.json({
    status: 'ok',
    service: 'Mr.Dr. API',
    version: '1.0.0',
    timestamp: new Date().toISOString(),
  });
});

// ── 7. API Routes ───────────────────────────────────────────
//   Route files will be created in Phase 7
app.use('/api/auth', require('./routes/auth'));
app.use('/api/medical-records', require('./routes/medicalRecords'));
app.use('/api/predictions', require('./routes/predictions'));
app.use('/api', require('./routes/api'));

// ── 8. 404 Handler — Unknown Routes ────────────────────────
app.use((_req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found. Please check the API documentation.',
  });
});

// ── 9. Global Error Handler ─────────────────────────────────
//   Express error-handling middleware (4 args)
app.use((err, _req, res, _next) => {
  console.error('──── UNHANDLED ERROR ────');
  console.error(err.stack || err);
  console.error('────────────────────────');

  const statusCode = err.statusCode || 500;

  res.status(statusCode).json({
    success: false,
    message: err.message || 'Internal Server Error',
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack }),
  });
});

// ── 10. Graceful Shutdown ───────────────────────────────────
process.on('unhandledRejection', (reason) => {
  console.error('UNHANDLED REJECTION:', reason);
});

process.on('SIGTERM', () => {
  console.log('SIGTERM received. Shutting down gracefully…');
  process.exit(0);
});

// ── 11. Start Server ────────────────────────────────────────
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log('');
  console.log('═══════════════════════════════════════════');
  console.log(`   🏥  Mr.Dr. API Server`);
  console.log(`   🌐  http://localhost:${PORT}`);
  console.log(`   🔧  Environment: ${process.env.NODE_ENV || 'development'}`);
  console.log('═══════════════════════════════════════════');
  console.log('');
});

module.exports = app;
