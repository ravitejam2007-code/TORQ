import Link from 'next/link';

export default function DownloadsPage() {
  return (
    <div style={{ display: 'grid', gap: '1.5rem' }}>
      <header>
        <h1 style={{ margin: '0 0 0.5rem', fontSize: '1.75rem' }}>Downloads &amp; Releases</h1>
        <p className="torq-muted" style={{ margin: 0, maxWidth: '68ch' }}>
          TORQ publishes download links, checksums, and signatures only when verified artifacts
          exist.
        </p>
      </header>

      <section
        className="torq-surface"
        style={{ padding: '1.75rem' }}
        aria-label="Release artifacts"
      >
        <span className="torq-badge">Empty State — No Artifacts Published</span>
        <h2 style={{ margin: '0.85rem 0 0.5rem', fontSize: '1.2rem' }}>
          No downloadable binaries are available yet
        </h2>
        <p className="torq-muted" style={{ margin: '0 0 1rem', maxWidth: '66ch' }}>
          TORQ CLI (<span className="torq-mono">M6</span>) and TORQ IDE (
          <span className="torq-mono">M7</span>) are currently{' '}
          <span className="torq-mono">Planned</span>. Real versioned archives, OS/architecture
          targets, SHA-256 checksums, and signatures will appear here only after signed builds are
          produced.
        </p>
        <Link href="/products" className="torq-btn">
          View Product Roadmap Status
        </Link>
      </section>
    </div>
  );
}
