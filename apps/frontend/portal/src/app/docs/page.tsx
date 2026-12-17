export default function DocsPage() {
  return (
    <div style={{ display: 'grid', gap: '1.5rem' }}>
      <header>
        <h1 style={{ margin: '0 0 0.5rem', fontSize: '1.75rem' }}>Documentation</h1>
        <p className="torq-muted" style={{ margin: 0, maxWidth: '68ch' }}>
          Setup overview, BYOK security rules, compatibility notes, and local M1 architecture.
        </p>
      </header>

      <section className="torq-surface" style={{ padding: '1.5rem' }}>
        <h2 style={{ margin: '0 0 0.65rem', fontSize: '1.15rem' }}>BYOK &amp; Privacy Model</h2>
        <ul
          className="torq-muted"
          style={{ margin: 0, paddingLeft: '1.2rem', display: 'grid', gap: '0.4rem' }}
        >
          <li>Provider API keys are never stored in browser local storage or client bundles.</li>
          <li>
            When M3 lands, credentials will be encrypted at rest server-side using AES-256-GCM.
          </li>
          <li>
            Model requests run only on explicit user submission with an inspectable context
            manifest.
          </li>
          <li>Generated code changes require explicit user diff review before application.</li>
        </ul>
      </section>

      <section className="torq-surface" style={{ padding: '1.5rem' }}>
        <h2 style={{ margin: '0 0 0.65rem', fontSize: '1.15rem' }}>Local M1 Development Setup</h2>
        <p className="torq-muted" style={{ margin: '0 0 0.75rem' }}>
          Requires Node.js <span className="torq-mono">24.x LTS</span> and npm{' '}
          <span className="torq-mono">&gt;=10.0.0</span>. Default local ports:
        </p>
        <ul
          className="torq-mono"
          style={{ margin: 0, paddingLeft: '1.2rem', fontSize: '0.875rem' }}
        >
          <li>Portal: http://localhost:3000</li>
          <li>Web Shell: http://localhost:3001</li>
          <li>Platform API: http://127.0.0.1:4000 (/health, /api/v1/meta)</li>
        </ul>
      </section>
    </div>
  );
}
