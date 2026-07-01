import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import helmet from 'helmet';

import taskRouter from './src/routes/taskRoutes.js';
import healthRouter from './src/routes/healthRoutes.js';
import { securityHeaders } from './src/middleware/security.js';
import { apiRateLimiter } from './src/middleware/rateLimiter.js';
import { notFoundHandler, errorHandler } from './src/middleware/errorHandler.js';

const app = express();
const PORT = process.env.PORT || 5000;
const NODE_ENV = process.env.NODE_ENV || 'development';

// ---- CORS ---------------------------------------------------------------
// Restrict cross-origin access to known frontend origins in production.
// CORS_ORIGIN accepts a comma-separated list; falls back to "*" in dev.
const allowedOrigins = (process.env.CORS_ORIGIN || '')
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean);

const corsOptions = {
  origin(origin, callback) {
    // Allow non-browser tools (curl, Postman) which send no Origin header.
    if (!origin || allowedOrigins.length === 0 || allowedOrigins.includes(origin)) {
      return callback(null, true);
    }
    return callback(new Error(`Origin ${origin} not allowed by CORS`));
  },
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
};

// ---- Middleware pipeline -------------------------------------------------
app.use(helmet()); // sensible default security headers
app.use(securityHeaders); // project-specific additions
app.use(cors(corsOptions));
app.use(morgan(NODE_ENV === 'production' ? 'combined' : 'dev'));
app.use(express.json({ limit: '10kb' })); // parse JSON bodies, cap payload size
app.use('/api', apiRateLimiter);

// ---- Routes ---------------------------------------------------------------
app.use('/health', healthRouter);
app.use('/api/tasks', taskRouter);

app.get('/', (req, res) => {
  res.status(200).json({
    name: 'TaskFlow API',
    version: '1.0.0',
    docs: 'See README.md for endpoint reference',
  });
});

// ---- Error handling (must be last) ----------------------------------------
app.use(notFoundHandler);
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`TaskFlow API running in ${NODE_ENV} mode on port ${PORT}`);
});

export default app;
