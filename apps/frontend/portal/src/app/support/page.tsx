export default function SupportPage() {
  return (
    <div style={{ display: 'grid', gap: '1.5rem' }}>
      <header>
        <h1 style={{ margin: '0 0 0.5rem', fontSize: '1.75rem' }}>Support &amp; Troubleshooting</h1>
        <p className="torq-muted" style={{ margin: 0, maxWidth: '68ch' }}>
          Common local setup checks and support policy status.
        </p>
      </header>

      <section className="torq-surface" style={{ padding: '1.5rem' }}>
        <span className="torq-badge">Open Decision #18 — Support Channels Pending</span>
        <h2 style={{ margin: '0.85rem 0 0.5rem', fontSize: '1.15rem' }}>
          Official Support &amp; Incident Contacts
        </h2>
        <p className="torq-muted" style={{ margin: 0, maxWidth: '66ch' }}>
          Dedicated support emails, SLA channels, and security incident reporting addresses are
          pending final operational setup and are intentionally not fabricated here. Do not share
          API keys, `.env` files, or credentials in public bug reports.
        </p>
      </section>

      <section className="torq-surface" style={{ padding: '1.5rem' }}>
        <h2 style={{ margin: '0 0 0.65rem', fontSize: '1.1rem' }}>Local M1 Troubleshooting</h2>
        <ul
          className="torq-muted"
          style={{ margin: 0, paddingLeft: '1.2rem', display: 'grid', gap: '0.4rem' }}
        >
          <li>
            Verify Node.js <span className="torq-mono">24.x</span> LTS is active (
            <span className="torq-mono">node -v</span>).
          </li>
          <li>
            On Windows PowerShell, invoke <span className="torq-mono">npm.cmd</span> if{' '}
            <span className="torq-mono">npm.ps1</span> is restricted.
          </li>
          <li>
            If the API status banner reports Offline, start{' '}
            <span className="torq-mono">npm.cmd run dev:api</span> and click Refresh Status.
          </li>
        </ul>
      </section>
    </div>
  );
}
