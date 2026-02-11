import express, { type Express } from 'express';
import swaggerUi from 'swagger-ui-express';
import YAML from 'yamljs';
import { createHealthRouter } from '@/routes/health.routes.js';
import { errorHandler } from '@/middleware/error.middleware.js';
import { join } from 'path';

/**
 * Configuration options for the Express application.
 */
export interface IAppConfig {
  // Add application configuration here as needed
}

/**
 * Creates and configures the Express application.
 * @param config - Application configuration
 * @returns Configured Express application
 */
export function createApp(config: IAppConfig): Express {
  const app = express();

  configureMiddleware(app);
  configureRoutes(app, config);
  configureErrorHandling(app);

  return app;
}

/**
 * Configures middleware for the Express application.
 * @param app - Express application instance
 */
function configureMiddleware(app: Express): void {
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));
}

/**
 * Configures routes for the Express application.
 * @param app - Express application instance
 * @param _config - Application configuration (unused)
 */
function configureRoutes(app: Express, _config: IAppConfig): void {
  // Load OpenAPI spec from project root
  const openapiPath = join(process.cwd(), 'openapi.yaml');
  // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
  const openapiDocument = YAML.load(openapiPath);

  // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
  app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(openapiDocument));
  app.use('/api', createHealthRouter());
}

/**
 * Configures error handling for the Express application.
 * @param app - Express application instance
 */
function configureErrorHandling(app: Express): void {
  app.use(errorHandler);
}




