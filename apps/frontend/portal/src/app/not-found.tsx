import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="torq-surface" style={{ padding: '1.75rem' }}>
      <span className="torq-badge">404</span>
      <h1 style={{ margin: '0.75rem 0 0.5rem', fontSize: '1.5rem' }}>Page Not Found</h1>
      <p className="torq-muted" style={{ margin: '0 0 1rem' }}>
        The requested TORQ Portal route does not exist.
      </p>
      <Link href="/" className="torq-btn torq-btn-primary">
        Return to Overview
      </Link>
    </div>
  );
}
