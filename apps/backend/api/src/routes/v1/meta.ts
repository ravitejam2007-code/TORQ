import type { FastifyInstance } from 'fastify';
import {
  API_CONTRACT_VERSION,
  ApiErrorEnvelopeSchema,
  MATURITY_LABELS,
  MetaResponseSchema,
  ProductDetailResponseSchema,
  ProductSlugSchema,
  ProductsResponseSchema,
  parseWithContract,
} from '@torq/contracts';
import { PRODUCT_CATALOG, getProductBySlug } from '@torq/shared';
import { API_SERVICE_NAME } from '../health.js';

export async function registerV1MetaRoutes(app: FastifyInstance): Promise<void> {
  app.get('/api/v1/meta', async () => {
    return MetaResponseSchema.parse({
      apiVersion: API_CONTRACT_VERSION,
      service: API_SERVICE_NAME,
      maturityLabels: [...MATURITY_LABELS],
      products: [...PRODUCT_CATALOG],
    });
  });

  app.get('/api/v1/products', async () => {
    return ProductsResponseSchema.parse({
      apiVersion: API_CONTRACT_VERSION,
      products: [...PRODUCT_CATALOG],
    });
  });

  app.get<{ Params: { slug: string } }>('/api/v1/products/:slug', async (request, reply) => {
    const parsedSlug = parseWithContract(ProductSlugSchema, request.params.slug);
    if (!parsedSlug.ok) {
      return reply.status(400).send(
        ApiErrorEnvelopeSchema.parse({
          error: {
            code: 'INVALID_PRODUCT_SLUG',
            category: 'validation',
            message: 'Product slug must be one of: web, cli, ide, extensions.',
          },
          requestId: request.id,
        }),
      );
    }

    const product = getProductBySlug(parsedSlug.data);
    if (!product) {
      return reply.status(404).send(
        ApiErrorEnvelopeSchema.parse({
          error: {
            code: 'PRODUCT_NOT_FOUND',
            category: 'not_found',
            message: 'Requested product was not found.',
          },
          requestId: request.id,
        }),
      );
    }

    return ProductDetailResponseSchema.parse({
      apiVersion: API_CONTRACT_VERSION,
      product,
    });
  });
}
