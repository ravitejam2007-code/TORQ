import { z } from 'zod';
import { MaturityLabelSchema, ProductDescriptorSchema } from './products.js';

export const API_CONTRACT_VERSION = 'v1' as const;

export const HealthResponseSchema = z.object({
  status: z.literal('ok'),
  service: z.string().min(1),
  version: z.string().min(1),
  apiVersion: z.literal(API_CONTRACT_VERSION),
  timestamp: z.string().min(1),
});

export type HealthResponse = z.infer<typeof HealthResponseSchema>;

export const MetaResponseSchema = z.object({
  apiVersion: z.literal(API_CONTRACT_VERSION),
  service: z.string().min(1),
  maturityLabels: z.array(MaturityLabelSchema),
  products: z.array(ProductDescriptorSchema),
});

export type MetaResponse = z.infer<typeof MetaResponseSchema>;

export const ProductsResponseSchema = z.object({
  apiVersion: z.literal(API_CONTRACT_VERSION),
  products: z.array(ProductDescriptorSchema),
});

export type ProductsResponse = z.infer<typeof ProductsResponseSchema>;

export const ProductDetailResponseSchema = z.object({
  apiVersion: z.literal(API_CONTRACT_VERSION),
  product: ProductDescriptorSchema,
});

export type ProductDetailResponse = z.infer<typeof ProductDetailResponseSchema>;
