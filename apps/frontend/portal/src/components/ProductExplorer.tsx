'use client';

import { useState } from 'react';
import type { ProductSurfaceGroup } from '@torq/contracts';
import { PRODUCT_CATALOG, filterProductsByGroup } from '@torq/shared';
import { ProductCard } from './ProductCard';

export interface ProductExplorerProps {
  readonly webUrl: string;
}

const FILTERS: ReadonlyArray<{ readonly id: 'all' | ProductSurfaceGroup; readonly label: string }> =
  [
    { id: 'all', label: 'All Surfaces' },
    { id: 'browser', label: 'Browser' },
    { id: 'terminal-desktop', label: 'CLI & IDE' },
    { id: 'ecosystem', label: 'Extensions' },
  ];

export function ProductExplorer({ webUrl }: ProductExplorerProps) {
  const [selectedGroup, setSelectedGroup] = useState<'all' | ProductSurfaceGroup>('all');
  const filtered = filterProductsByGroup(selectedGroup);

  return (
    <div>
      <div
        role="group"
        aria-label="Filter products by surface"
        style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1.25rem' }}
      >
        {FILTERS.map((filter) => {
          const active = selectedGroup === filter.id;
          return (
            <button
              key={filter.id}
              type="button"
              aria-pressed={active}
              className={`torq-btn ${active ? 'torq-btn-primary' : ''}`}
              onClick={() => setSelectedGroup(filter.id)}
            >
              {filter.label}
            </button>
          );
        })}
      </div>

      {filtered.length === 0 ? (
        <div className="torq-surface" style={{ padding: '1.25rem' }}>
          <p className="torq-muted" style={{ margin: 0 }}>
            No product surfaces match the selected filter ({PRODUCT_CATALOG.length} total).
          </p>
        </div>
      ) : (
        <div
          style={{
            display: 'grid',
            gap: '1rem',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          }}
        >
          {filtered.map((product) => (
            <ProductCard key={product.slug} product={product} webUrl={webUrl} />
          ))}
        </div>
      )}
    </div>
  );
}
