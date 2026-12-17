import Link from 'next/link';
import { PRODUCT_CATALOG } from '@torq/shared';
import { ApiStatusBanner } from '../components/ApiStatusBanner';
import { ProductCard } from '../components/ProductCard';
import { getPortalEnv } from '../lib/env';

const CORE_PRINCIPLES = [
  'BYOK-first: users control provider credentials and model selection.',
  'Explicit consent before any prompt or code leaves your environment.',
  'Selected project context is inspectable before submission.',
  'AI-generated code changes require review before application.',
  'Product maturity and platform support are stated accurately.',
] as const;

export default function HomePage() {
  const { webUrl, apiUrl } = getPortalEnv();

  return (
    <div style={{ display: 'grid', gap: '2.5rem' }}>
      <section className="torq-surface" style={{ padding: '2rem' }}>
        <span className="torq-badge torq-badge-accent">Milestone M1 — Portal Alpha</span>
        <h1 style={{ fontSize: '2rem', margin: '0.85rem 0 0.75rem', lineHeight: 1.2 }}>
          TORQ AI Development Platform
        </h1>
        <p className="torq-muted" style={{ maxWidth: '68ch', margin: '0 0 1.25rem' }}>
          A unified BYOK-first platform for independent developers, students, and engineering teams
          to discover, compare, and launch TORQ development environments with consistent privacy and
          credential controls.
        </p>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
          <a href={webUrl} className="torq-btn torq-btn-primary">
            Open Web Shell
          </a>
          <Link href="/products" className="torq-btn">
            Compare Products
          </Link>
          <Link href="/docs" className="torq-btn">
            Read Setup &amp; BYOK Docs
          </Link>
        </div>
      </section>

      <ApiStatusBanner apiBaseUrl={apiUrl} />

      <section aria-labelledby="surfaces-heading">
        <div
          style={{
            display: 'flex',
            alignItems: 'baseline',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '0.5rem',
            marginBottom: '1rem',
          }}
        >
          <h2 id="surfaces-heading" style={{ margin: 0, fontSize: '1.35rem' }}>
            Product Family
          </h2>
          <span className="torq-muted" style={{ fontSize: '0.875rem' }}>
            All surfaces follow truthful maturity labeling — no fabricated downloads.
          </span>
        </div>

        <div
          style={{
            display: 'grid',
            gap: '1rem',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          }}
        >
          {PRODUCT_CATALOG.map((product) => (
            <ProductCard key={product.slug} product={product} webUrl={webUrl} />
          ))}
        </div>
      </section>

      <section className="torq-surface" style={{ padding: '1.5rem' }} aria-labelledby="principles">
        <h2 id="principles" style={{ margin: '0 0 0.75rem', fontSize: '1.15rem' }}>
          Security &amp; Consent Principles
        </h2>
        <ul
          className="torq-muted"
          style={{ margin: 0, paddingLeft: '1.25rem', display: 'grid', gap: '0.4rem' }}
        >
          {CORE_PRINCIPLES.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>
    </div>
  );
}
