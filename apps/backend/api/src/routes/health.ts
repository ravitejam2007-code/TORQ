import type { FastifyInstance } from 'fastify';
import { API_CONTRACT_VERSION, HealthResponseSchema } from '@torq/contracts';

export const API_SERVICE_NAME = 'torq-api';
export const API_SERVICE_VERSION = '0.1.0';

export async function registerHealthRoutes(app: FastifyInstance): Promise<void> {
  app.get('/health', async () => {
    return HealthResponseSchema.parse({
      status: 'ok',
      service: API_SERVICE_NAME,
      version: API_SERVICE_VERSION,
      apiVersion: API_CONTRACT_VERSION,
      timestamp: new Date().toISOString(),
    });
  });
}
