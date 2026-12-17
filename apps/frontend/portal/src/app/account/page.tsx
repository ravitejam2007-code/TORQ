import Link from 'next/link';

export default function AccountPage() {
  return (
    <div style={{ display: 'grid', gap: '1.5rem' }}>
      <header>
        <span className="torq-badge">Scheduled for Milestone M3 (Open Decision #4)</span>
        <h1 style={{ margin: '0.75rem 0 0.5rem', fontSize: '1.75rem' }}>
          Account &amp; BYOK Access
        </h1>
        <p className="torq-muted" style={{ margin: 0, maxWidth: '68ch' }}>
          Authentication, session management, and encrypted BYOK credential storage are not part of
          Milestone M1 and will be implemented in Milestone M3.
        </p>
      </header>

      <section className="torq-surface" style={{ padding: '1.5rem' }}>
        <h2 style={{ margin: '0 0 0.5rem', fontSize: '1.1rem' }}>What arrives in M3</h2>
        <ul className="torq-muted" style={{ margin: '0 0 1rem', paddingLeft: '1.2rem' }}>
          <li>Server-side authentication with HttpOnly, SameSite session cookies.</li>
          <li>AES-256-GCM encrypted BYOK credential vault with zero plaintext key readback.</li>
          <li>Per-user workspace and credential ownership isolation.</li>
        </ul>
        <Link href="/docs" className="torq-btn">
          Review Security Architecture
        </Link>
      </section>
    </div>
  );
}
