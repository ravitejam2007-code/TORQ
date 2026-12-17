import { z } from 'zod';

export const MATURITY_LABELS = ['Planned', 'Experimental', 'Beta', 'Stable', 'Deprecated'] as const;

export const MaturityLabelSchema = z.enum(MATURITY_LABELS);
export type MaturityLabel = z.infer<typeof MaturityLabelSchema>;

export const PRODUCT_SLUGS = ['web', 'cli', 'ide', 'extensions'] as const;
export const ProductSlugSchema = z.enum(PRODUCT_SLUGS);
export type ProductSlug = z.infer<typeof ProductSlugSchema>;

export const PRODUCT_SURFACE_GROUPS = ['browser', 'terminal-desktop', 'ecosystem'] as const;
export const ProductSurfaceGroupSchema = z.enum(PRODUCT_SURFACE_GROUPS);
export type ProductSurfaceGroup = z.infer<typeof ProductSurfaceGroupSchema>;

export const PRODUCT_ACTION_KINDS = [
  'open-web',
  'download',
  'install-guide',
  'join-beta',
  'coming-soon',
] as const;
export const ProductActionKindSchema = z.enum(PRODUCT_ACTION_KINDS);
export type ProductActionKind = z.infer<typeof ProductActionKindSchema>;

export const ProductDescriptorSchema = z.object({
  slug: ProductSlugSchema,
  name: z.string().min(1),
  surfaceGroup: ProductSurfaceGroupSchema,
  tagline: z.string().min(1),
  purpose: z.string().min(1),
  maturity: MaturityLabelSchema,
  supportedPlatforms: z.array(z.string().min(1)).min(1),
  requirements: z.array(z.string().min(1)).min(1),
  capabilities: z.array(z.string().min(1)).min(1),
  version: z.string().min(1),
  lastUpdated: z.string().min(1),
  actionKind: ProductActionKindSchema,
  actionLabel: z.string().min(1),
  downloadsAvailable: z.boolean(),
  plannedMilestone: z.string().min(1),
});

export type ProductDescriptor = z.infer<typeof ProductDescriptorSchema>;
