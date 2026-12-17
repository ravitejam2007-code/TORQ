import { describe, expect, it } from 'vitest';
import {
  ApiErrorEnvelopeSchema,
  HealthResponseSchema,
  MetaResponseSchema,
  ProductDetailResponseSchema,
  ProductsResponseSchema,
} from '@torq/contracts';
import { buildApp } from '../src/app.js';
import { parseApiEnv } from '../src/config/env.js';

const TEST_ENV = parseApiEnv({
  HOST: '127.0.0.1',
  PORT: '4000',
  LOG_LEVEL: 'silent',
  CORS_ORIGINS: 'http://localhost:3000,http://localhost:3001',
});

describe('@torq/api', () => {
  it('validates environment configuration and rejects invalid ports or origins', () => {
    expect(TEST_ENV.port).toBe(4000);
    expect(TEST_ENV.corsOrigins).toEqual(['http://localhost:3000', 'http://localhost:3001']);

    expect(() => parseApiEnv({ PORT: '99999' })).toThrow(/Invalid backend API environment/);
    expect(() => parseApiEnv({ CORS_ORIGINS: 'ftp://bad-origin.example' })).toThrow(
      /Unsupported CORS_ORIGINS protocol/,
    );
  });

  it('serves GET /health with contract payload, security headers, and request id', async () => {
    const app = await buildApp({ env: TEST_ENV });
    try {
      const response = await app.inject({
        method: 'GET',
        url: '/health',
        headers: { 'x-request-id': 'req-health-check' },
      });

      expect(response.statusCode).toBe(200);
      expect(response.headers['x-request-id']).toBe('req-health-check');
      expect(response.headers['x-content-type-options']).toBe('nosniff');

      const body = HealthResponseSchema.parse(response.json());
      expect(body.status).toBe('ok');
      expect(body.service).toBe('torq-api');
      expect(body.apiVersion).toBe('v1');
    } finally {
      await app.close();
    }
  });

  it('serves GET /api/v1/meta and /api/v1/products routes with validation', async () => {
    const app = await buildApp({ env: TEST_ENV });
    try {
      const metaRes = await app.inject({ method: 'GET', url: '/api/v1/meta' });
      expect(metaRes.statusCode).toBe(200);
      const meta = MetaResponseSchema.parse(metaRes.json());
      expect(meta.products).toHaveLength(4);

      const listRes = await app.inject({ method: 'GET', url: '/api/v1/products' });
      expect(listRes.statusCode).toBe(200);
      expect(ProductsResponseSchema.parse(listRes.json()).products).toHaveLength(4);

      const detailRes = await app.inject({ method: 'GET', url: '/api/v1/products/web' });
      expect(detailRes.statusCode).toBe(200);
      const detail = ProductDetailResponseSchema.parse(detailRes.json());
      expect(detail.product.maturity).toBe('Planned');

      const badSlugRes = await app.inject({ method: 'GET', url: '/api/v1/products/unknown' });
      expect(badSlugRes.statusCode).toBe(400);
      const errBody = ApiErrorEnvelopeSchema.parse(badSlugRes.json());
      expect(errBody.error.category).toBe('validation');
    } finally {
      await app.close();
    }
  });

  it('enforces CORS allowlist and returns redacted normalized errors without stack traces', async () => {
    const app = await buildApp({ env: TEST_ENV });
    app.get('/__test-internal-error', () => {
      const secretToken = ['sk', 'proj', 'abcdefghijklmnop1234'].join('-');
      throw new Error(`Provider failure with ${secretToken}`);
    });

    try {
      const allowedCors = await app.inject({
        method: 'GET',
        url: '/health',
        headers: { origin: 'http://localhost:3000' },
      });
      expect(allowedCors.headers['access-control-allow-origin']).toBe('http://localhost:3000');

      const blockedCors = await app.inject({
        method: 'GET',
        url: '/health',
        headers: { origin: 'https://untrusted.example.com' },
      });
      expect(blockedCors.headers['access-control-allow-origin']).toBeUndefined();

      const notFound = await app.inject({ method: 'GET', url: '/api/v1/missing' });
      expect(notFound.statusCode).toBe(404);
      expect(ApiErrorEnvelopeSchema.parse(notFound.json()).error.category).toBe('not_found');

      const internalErr = await app.inject({ method: 'GET', url: '/__test-internal-error' });
      expect(internalErr.statusCode).toBe(500);
      const rawText = internalErr.body;
      expect(rawText).not.toContain('sk-proj');
      expect(rawText).not.toContain('__test-internal-error');
      const parsed = ApiErrorEnvelopeSchema.parse(internalErr.json());
      expect(parsed.error.category).toBe('internal');
    } finally {
      await app.close();
    }
  });
});
