import { createApp } from '@/app.js';

const PORT = process.env.PORT ?? 3000;

/**
 * Starts the Express server.
 */
function startServer(): void {
  const app = createApp({});

  app.listen(PORT, () => {
    // eslint-disable-next-line no-console
    console.log(`Server is running on http://localhost:${PORT}`);
    // eslint-disable-next-line no-console
    console.log(`API Documentation: http://localhost:${PORT}/api-docs`);
    // eslint-disable-next-line no-console
    console.log(`Health check: http://localhost:${PORT}/api/health`);
  });
}

startServer();


