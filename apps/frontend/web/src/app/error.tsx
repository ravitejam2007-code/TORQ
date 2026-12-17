'use client';

export default function WebError({
  reset,
}: Readonly<{
  error: Error & { digest?: string };
  reset: () => void;
}>) {
  return (
    <div style={{ padding: '2rem' }} role="alert">
      <span className="torq-badge torq-badge-error">Workspace Error</span>
      <h1 style={{ margin: '0.75rem 0 0.5rem', fontSize: '1.35rem' }}>
        Unable to load TORQ Web Shell
      </h1>
      <button type="button" className="torq-btn torq-btn-primary" onClick={reset}>
        Try again
      </button>
    </div>
  );
}
