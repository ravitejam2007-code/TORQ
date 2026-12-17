'use client';

export default function PortalError({
  reset,
}: Readonly<{
  error: Error & { digest?: string };
  reset: () => void;
}>) {
  return (
    <div className="torq-surface" style={{ padding: '1.75rem' }} role="alert">
      <span className="torq-badge torq-badge-error">Render Error</span>
      <h1 style={{ margin: '0.75rem 0 0.5rem', fontSize: '1.35rem' }}>Something went wrong</h1>
      <p className="torq-muted" style={{ margin: '0 0 1rem' }}>
        Unable to render this Portal view safely.
      </p>
      <button type="button" className="torq-btn torq-btn-primary" onClick={reset}>
        Try again
      </button>
    </div>
  );
}
