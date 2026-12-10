import { createServer, Server } from 'http';
import { Express } from 'express';

import { createApp } from './app';

export const DEFAULT_PORT = 3000;
export const DEFAULT_HOST = '0.0.0.0';

const MIN_PORT = 0;
const MAX_PORT = 65535;

export interface HttpServerOptions {
  readonly port?: number;
  readonly host?: string;
  readonly app?: Express;
}

export function resolvePort(rawPort: string | undefined = process.env.PORT): number {
  if (rawPort === undefined || rawPort.trim() === '') {
    return DEFAULT_PORT;
  }

  const port = Number(rawPort);

  if (!Number.isInteger(port) || port < MIN_PORT || port > MAX_PORT) {
    throw new RangeError(
      `Invalid HTTP port "${rawPort}". Expected an integer between ${MIN_PORT} and ${MAX_PORT}.`,
    );
  }

  return port;
}

export function resolveHost(rawHost: string | undefined = process.env.HOST): string {
  if (rawHost === undefined || rawHost.trim() === '') {
    return DEFAULT_HOST;
  }

  return rawHost.trim();
}

// El servidor recibe la aplicación ya compuesta; no conoce los casos de uso.
export function startServer(options: HttpServerOptions = {}): Server {
  const app = options.app ?? createApp();
  const port = options.port ?? resolvePort();
  const host = options.host ?? resolveHost();

  const server = createServer(app);

  server.once('error', (error: NodeJS.ErrnoException) => {
    console.error(`[server] HTTP server error: ${error.message}`);
  });

  server.listen(port, host, () => {
    const address = server.address();
    const boundPort =
      typeof address === 'object' && address !== null ? address.port : port;
    const displayHost = host === DEFAULT_HOST ? 'localhost' : host;

    console.log(
      `[server] Product catalog API listening on http://${displayHost}:${boundPort}`,
    );
  });

  return server;
}