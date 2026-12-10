import { Server } from 'http';

import { startServer } from './server';

const SHUTDOWN_TIMEOUT_MS = 10_000;

// Punto de entrada del proceso: delega el arranque y registra el cierre ordenado.
export function bootstrap(): Server {
  const server = startServer();

  const shutdown = (signal: NodeJS.Signals): void => {
    console.log(`[server] Received ${signal}. Closing HTTP server...`);

    const forcedExit = setTimeout(() => {
      console.error('[server] Forced shutdown after timeout.');
      process.exit(1);
    }, SHUTDOWN_TIMEOUT_MS);
    forcedExit.unref();

    server.close((error?: Error) => {
      clearTimeout(forcedExit);

      if (error !== undefined) {
        console.error(`[server] Error while closing HTTP server: ${error.message}`);
        process.exitCode = 1;
      }

      process.exit();
    });
  };

  process.once('SIGINT', () => shutdown('SIGINT'));
  process.once('SIGTERM', () => shutdown('SIGTERM'));

  return server;
}

bootstrap();