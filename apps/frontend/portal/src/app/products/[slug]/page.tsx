import Link from 'next/link';
import { notFound } from 'next/navigation';
import { PRODUCT_SLUGS } from '@torq/contracts';
import { getProductBySlug } from '@torq/shared';
import { getPortalEnv } from '../../../lib/env';

export function generateStaticParams() {
  return PRODUCT_SLUGS.map((slug) => ({ slug }));
}

export default async function ProductDetailPage({
  params,
}: Readonly<{ params: Promise<{ slug: string }> }>) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) {
    notFound();
  }

  const { webUrl } = getPortalEnv();

  return (
    <div style={{ display: 'grid', gap: '1.5rem' }}>
      <div>
        <Link href="/products" className="torq-muted" style={{ fontSize: '0.875rem' }}>
          ← Back to all products
        </Link>
      </div>

      <section className="torq-surface" style={{ padding: '1.75rem' }}>
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '0.75rem',
          }}
        >
          <h1 style={{ margin: 0, fontSize: '1.75rem' }}>{product.name}</h1>
          <span className="torq-badge">Maturity: {product.maturity}</span>
        </div>

        <p className="torq-muted" style={{ margin: '0.75rem 0 1rem', maxWidth: '68ch' }}>
          {product.purpose}
        </p>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
          {product.actionKind === 'open-web' ? (
            <a href={webUrl} className="torq-btn torq-btn-primary">
              {product.actionLabel}
            </a>
          ) : (
            <button type="button" className="torq-btn" disabled aria-disabled="true">
              {product.actionLabel}
            </button>
          )}
          <Link href="/downloads" className="torq-btn">
            Release &amp; Download Status
          </Link>
        </div>
      </section>

      <div
        style={{
          display: 'grid',
          gap: '1rem',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
        }}
      >
        <section className="torq-surface" style={{ padding: '1.25rem' }}>
          <h2 style={{ margin: '0 0 0.65rem', fontSize: '1.05rem' }}>Supported Platforms</h2>
          <ul className="torq-muted" style={{ margin: 0, paddingLeft: '1.2rem' }}>
            {product.supportedPlatforms.map((platform) => (
              <li key={platform}>{platform}</li>
            ))}
          </ul>
        </section>

        <section className="torq-surface" style={{ padding: '1.25rem' }}>
          <h2 style={{ margin: '0 0 0.65rem', fontSize: '1.05rem' }}>
            Requirements &amp; Milestone
          </h2>
          <p className="torq-mono" style={{ margin: '0 0 0.5rem', fontSize: '0.875rem' }}>
            Version: {product.version} · Target: {product.plannedMilestone}
          </p>
          <ul className="torq-muted" style={{ margin: 0, paddingLeft: '1.2rem' }}>
            {product.requirements.map((req) => (
              <li key={req}>{req}</li>
            ))}
          </ul>
        </section>
      </div>

      <section className="torq-surface" style={{ padding: '1.25rem' }}>
        <h2 style={{ margin: '0 0 0.65rem', fontSize: '1.05rem' }}>Capabilities &amp; Roadmap</h2>
        <ul className="torq-muted" style={{ margin: 0, paddingLeft: '1.2rem' }}>
          {product.capabilities.map((cap) => (
            <li key={cap}>{cap}</li>
          ))}
        </ul>
      </section>
    </div>
  );
}
