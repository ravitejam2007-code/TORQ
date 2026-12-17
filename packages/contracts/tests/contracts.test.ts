import { describe, expect, it } from 'vitest';
import {
  API_CONTRACT_VERSION,
  ApiErrorEnvelopeSchema,
  HealthResponseSchema,
  MATURITY_LABELS,
  MetaResponseSchema,
  ProductDescriptorSchema,
  parseWithContract,
} from '../src/index.js';

describe('@torq/contracts', () => {
  it('validates health and error envelope contracts', () => {
    const health = parseWithContract(HealthResponseSchema, {
      status: 'ok',
      service: 'torq-api',
      version: '0.1.0',
      apiVersion: API_CONTRACT_VERSION,
      timestamp: '2026-12-16T12:00:00.000Z',
    });
    expect(health.ok).toBe(true);

    const err = parseWithContract(ApiErrorEnvelopeSchema, {
      error: {
        code: 'INVALID_REQUEST',
        category: 'validation',
        message: 'Invalid product slug.',
      },
      requestId: 'req-123',
    });
    expect(err.ok).toBe(true);
  });

  it('rejects malformed payloads with normalized issues', () => {
    const invalid = parseWithContract(ProductDescriptorSchema, {
      slug: 'invalid-slug',
      name: '',
    });

    expect(invalid.ok).toBe(false);
    if (!invalid.ok) {
      expect(invalid.issues.length).toBeGreaterThan(0);
      expect(invalid.issues.some((i) => i.path === 'slug')).toBe(true);
    }
  });

  it('validates meta payload with official maturity labels', () => {
    const parsed = parseWithContract(MetaResponseSchema, {
      apiVersion: 'v1',
      service: 'torq-api',
      maturityLabels: [...MATURITY_LABELS],
      products: [],
    });
    expect(parsed.ok).toBe(true);
  });
});
