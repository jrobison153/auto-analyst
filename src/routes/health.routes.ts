import { Router, type Request, type Response } from 'express';
import type { IHealthResponse } from '@/types/index.js';

/**
 * Creates the health router with health check endpoint.
 * @returns Express router instance
 */
export function createHealthRouter(): Router {
  const router = Router();

  router.get('/health', getHealthStatus);

  return router;
}

/**
 * Health check endpoint handler.
 * @param _req - Express request object (unused)
 * @param res - Express response object
 */
function getHealthStatus(_req: Request, res: Response): void {
  const response: IHealthResponse = {
    status: 'ok',
    timestamp: new Date().toISOString(),
  };
  res.json(response);
}

