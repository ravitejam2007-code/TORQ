import { z } from 'zod';

export const ERROR_CATEGORIES = [
  'authentication',
  'permission',
  'quota',
  'rate_limit',
  'invalid_model',
  'invalid_request',
  'unavailable',
  'timeout',
  'network',
  'unknown',
  'validation',
  'not_found',
  'internal',
] as const;

export const ErrorCategorySchema = z.enum(ERROR_CATEGORIES);
export type ErrorCategory = z.infer<typeof ErrorCategorySchema>;

export const ApiErrorBodySchema = z.object({
  code: z.string().min(1),
  category: ErrorCategorySchema,
  message: z.string().min(1),
});

export const ApiErrorEnvelopeSchema = z.object({
  error: ApiErrorBodySchema,
  requestId: z.string().min(1),
});

export type ApiErrorEnvelope = z.infer<typeof ApiErrorEnvelopeSchema>;
