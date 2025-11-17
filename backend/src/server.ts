import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import compression from 'compression';
import morgan from 'morgan';
import * as trpcExpress from '@trpc/server/adapters/express';
import { appRouter } from '@/server/routers/_app';
import { createContext } from '@/server/context';
import dotenv from 'dotenv';

dotenv.config();

const app = express();

/**
 * @summary
 * Security middleware configuration
 */
app.use(helmet());
app.use(
  cors({
    origin: process.env.CORS_ORIGINS?.split(',') || ['http://localhost:3000'],
    credentials: true,
  })
);

/**
 * @summary
 * Request processing middleware
 */
app.use(compression());
app.use(express.json());
app.use(morgan('combined'));

/**
 * @summary
 * Health check endpoint
 */
app.get('/health', (req, res) => {
  res.json({ status: 'healthy', timestamp: new Date().toISOString() });
});

/**
 * @summary
 * tRPC endpoint configuration
 * @endpoint /api/trpc
 */
app.use(
  '/api/trpc',
  trpcExpress.createExpressMiddleware({
    router: appRouter,
    createContext,
  })
);

/**
 * @summary
 * Graceful shutdown handling
 */
process.on('SIGTERM', () => {
  console.log('SIGTERM received, closing server gracefully');
  server.close(() => {
    console.log('Server closed');
    process.exit(0);
  });
});

/**
 * @summary
 * Server startup
 */
const PORT = parseInt(process.env.PORT || '3000');
const server = app.listen(PORT, () => {
  console.log(`✓ tRPC Server running on port ${PORT}`);
  console.log(`✓ tRPC endpoint: http://localhost:${PORT}/api/trpc`);
  console.log(`✓ Health check: http://localhost:${PORT}/health`);
});

export default server;
