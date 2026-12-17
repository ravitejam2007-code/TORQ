export default function PrivacyPage() {
  return (
    <div style={{ display: 'grid', gap: '1.5rem' }}>
      <header>
        <span className="torq-badge">Draft Notice — Pending Legal Review (Open Decision #19)</span>
        <h1 style={{ margin: '0.75rem 0 0.5rem', fontSize: '1.75rem' }}>Privacy Policy</h1>
        <p className="torq-muted" style={{ margin: 0, maxWidth: '68ch' }}>
          Formal legal privacy policy text is pending review and has not been finalized.
        </p>
      </header>

      <section className="torq-surface" style={{ padding: '1.5rem' }}>
        <h2 style={{ margin: '0 0 0.65rem', fontSize: '1.1rem' }}>Engineering Commitments</h2>
        <ul
          className="torq-muted"
          style={{ margin: 0, paddingLeft: '1.2rem', display: 'grid', gap: '0.4rem' }}
        >
          <li>No silent background uploads of repository source code.</li>
          <li>No retention of prompt or code bodies in default operational logs.</li>
          <li>No model training on user code without a separate explicit opt-in.</li>
          <li>M1 collects no user accounts, cookies, or BYOK credentials.</li>
        </ul>
      </section>
    </div>
  );
}
