import fs from 'node:fs';
import path from 'node:path';
import { buildApp } from './app.js';
import { parseApiEnv } from './config/env.js';

const localEnvFile = path.resolve(process.cwd(), '.env');
if (fs.existsSync(localEnvFile) && typeof process.loadEnvFile === 'function') {
  process.loadEnvFile(localEnvFile);
}

const env = parseApiEnv(process.env);
const app = await buildApp({ env });

let shuttingDown = false;

async function shutdown(signal: string): Promise<void> {
  if (shuttingDown) {
    return;
  }
  shuttingDown = true;
  app.log.info({ signal }, 'Shutting down TORQ API server');
  try {
    await app.close();
    process.exit(0);
  } catch (err) {
    app.log.error({ err }, 'Error during shutdown');
    process.exit(1);
  }
}

process.on('SIGINT', () => {
  void shutdown('SIGINT');
});
process.on('SIGTERM', () => {
  void shutdown('SIGTERM');
});

try {
  await app.listen({ host: env.host, port: env.port });
} catch (err) {
  app.log.error({ err }, 'Failed to start TORQ API server');
  process.exit(1);
}
