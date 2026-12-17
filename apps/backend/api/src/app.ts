import crypto from 'node:crypto';
import cors from '@fastify/cors';
import helmet from '@fastify/helmet';
import Fastify, { type FastifyError, type FastifyInstance } from 'fastify';
import { ApiErrorEnvelopeSchema } from '@torq/contracts';
import { toSafeErrorMessage } from '@torq/shared';
import type { ApiEnvConfig } from './config/env.js';
import { registerHealthRoutes } from './routes/health.js';
import { registerV1MetaRoutes } from './routes/v1/meta.js';

export interface BuildAppOptions {
  readonly env: ApiEnvConfig;
}

export async function buildApp(options: BuildAppOptions): Promise<FastifyInstance> {
  const { env } = options;

  const app = Fastify({
    logger: {
      level: env.logLevel,
      redact: {
        paths: [
          'req.headers.authorization',
          'req.headers.cookie',
          'req.headers["x-api-key"]',
          'res.headers["set-cookie"]',
        ],
        censor: '[REDACTED]',
      },
    },
    requestIdHeader: 'x-request-id',
    genReqId: (req) => {
      const incoming = req.headers['x-request-id'];
      if (typeof incoming === 'string' && /^[a-zA-Z0-9_-]{1,64}$/.test(incoming)) {
        return incoming;
      }
      return crypto.randomUUID();
    },
  });

  await app.register(helmet, {
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'none'"],
        frameAncestors: ["'none'"],
      },
    },
  });

  const allowedOrigins = new Set(env.corsOrigins);
  await app.register(cors, {
    credentials: false,
    methods: ['GET', 'OPTIONS'],
    origin: (origin, callback) => {
      if (!origin) {
        callback(null, true);
        return;
      }
      callback(null, allowedOrigins.has(origin));
    },
  });

  app.addHook('onSend', async (request, reply, payload) => {
    reply.header('x-request-id', request.id);
    return payload;
  });

  app.setNotFoundHandler((request, reply) => {
    return reply.status(404).send(
      ApiErrorEnvelopeSchema.parse({
        error: {
          code: 'ROUTE_NOT_FOUND',
          category: 'not_found',
          message: 'The requested API route does not exist.',
        },
        requestId: request.id,
      }),
    );
  });

  app.setErrorHandler((error: FastifyError, request, reply) => {
    const statusCode =
      typeof error.statusCode === 'number' && error.statusCode >= 400 && error.statusCode < 600
        ? error.statusCode
        : 500;

    const category =
      statusCode === 400
        ? 'validation'
        : statusCode === 404
          ? 'not_found'
          : statusCode >= 500
            ? 'internal'
            : 'invalid_request';

    const message =
      statusCode >= 500
        ? 'An internal server error occurred.'
        : toSafeErrorMessage(error, 'Request could not be processed.');

    if (statusCode >= 500) {
      request.log.error(
        {
          requestId: request.id,
          statusCode,
          errorMessage: toSafeErrorMessage(error),
        },
        'Unhandled backend API error',
      );
    }

    return reply.status(statusCode).send(
      ApiErrorEnvelopeSchema.parse({
        error: {
          code: statusCode >= 500 ? 'INTERNAL_ERROR' : 'REQUEST_ERROR',
          category,
          message,
        },
        requestId: request.id,
      }),
    );
  });

  await app.register(registerHealthRoutes);
  await app.register(registerV1MetaRoutes);

  return app;
}
