import Link from 'next/link';
import type { ProductDescriptor } from '@torq/contracts';
import styles from './ProductCard.module.css';

export interface ProductCardProps {
  readonly product: ProductDescriptor;
  readonly webUrl: string;
}

export function ProductCard({ product, webUrl }: ProductCardProps) {
  return (
    <article className={styles.card}>
      <div>
        <div className={styles.header}>
          <div>
            <h3 className={styles.title}>{product.name}</h3>
            <p className={styles.tagline}>{product.tagline}</p>
          </div>
          <span className="torq-badge" aria-label={`Maturity status: ${product.maturity}`}>
            {product.maturity}
          </span>
        </div>

        <div className={styles.meta} style={{ marginTop: '0.85rem' }}>
          <div>
            <strong>Platforms:</strong> {product.supportedPlatforms.join('; ')}
          </div>
          <div>
            <strong>Status:</strong> <span className="torq-mono">{product.version}</span> · Updated{' '}
            {product.lastUpdated}
          </div>
        </div>

        <ul className={styles.list}>
          {product.capabilities.slice(0, 3).map((cap) => (
            <li key={cap}>{cap}</li>
          ))}
        </ul>
      </div>

      <div className={styles.actions}>
        {product.actionKind === 'open-web' ? (
          <a href={webUrl} className="torq-btn torq-btn-primary">
            {product.actionLabel}
          </a>
        ) : (
          <button type="button" className="torq-btn" disabled aria-disabled="true">
            {product.actionLabel}
          </button>
        )}

        <Link href={`/products/${product.slug}`} className="torq-btn">
          View Details
        </Link>
      </div>
    </article>
  );
}
