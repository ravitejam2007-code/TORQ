import { describe, expect, it } from 'vitest';
import { ProductDescriptorSchema } from '@torq/contracts';
import {
  CHANGELOG_ENTRIES,
  PRODUCT_CATALOG,
  filterProductsByGroup,
  getProductBySlug,
  redactSensitiveText,
  toSafeErrorMessage,
} from '../src/index.js';

describe('@torq/shared', () => {
  it('provides valid product catalog entries with Planned maturity and no fake downloads', () => {
    expect(PRODUCT_CATALOG).toHaveLength(4);

    for (const product of PRODUCT_CATALOG) {
      const parsed = ProductDescriptorSchema.safeParse(product);
      expect(parsed.success, `Invalid product ${product.slug}`).toBe(true);
      expect(product.maturity).toBe('Planned');
      expect(product.downloadsAvailable).toBe(false);
    }

    expect(getProductBySlug('web')?.name).toBe('TORQ Web');
    expect(getProductBySlug('nonexistent')).toBeUndefined();
    expect(filterProductsByGroup('all')).toHaveLength(4);
    expect(filterProductsByGroup('terminal-desktop')).toHaveLength(2);
    expect(CHANGELOG_ENTRIES.length).toBeGreaterThanOrEqual(2);
  });

  it('redacts credentials and strips stack traces from error messages', () => {
    const fakeKey = ['sk', 'proj', 'abcdefghijklmnop1234'].join('-');
    const fakeGh = ['github', 'pat', '11ABCDEFGHIJKLMNOPQRST', '1234567890abcd'].join('_');
    const err = new Error(
      `Failed using ${fakeKey} and ${fakeGh}\n    at secretFn (/app/api.ts:12:4)`,
    );

    const safe = toSafeErrorMessage(err);
    expect(safe).not.toContain(fakeKey);
    expect(safe).not.toContain(fakeGh);
    expect(safe).not.toContain('secretFn');
    expect(safe).toContain('[REDACTED]');

    const syntheticDbUrl = ['postgres', '://admin:', 'superpass123@db.internal:5432/torq'].join('');
    expect(redactSensitiveText(syntheticDbUrl)).toBe(
      ['postgres', '://admin:[REDACTED]@db.internal:5432/torq'].join(''),
    );
    expect(toSafeErrorMessage(null, 'Fallback message')).toBe('Fallback message');
  });
});
