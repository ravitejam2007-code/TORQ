export default function TermsPage() {
  return (
    <div style={{ display: 'grid', gap: '1.5rem' }}>
      <header>
        <span className="torq-badge">Draft Notice — Pending Legal Review (Open Decision #19)</span>
        <h1 style={{ margin: '0.75rem 0 0.5rem', fontSize: '1.75rem' }}>Terms of Service</h1>
        <p className="torq-muted" style={{ margin: 0, maxWidth: '68ch' }}>
          Formal legal terms of service are pending legal review and are not yet published.
        </p>
      </header>

      <section className="torq-surface" style={{ padding: '1.5rem' }}>
        <h2 style={{ margin: '0 0 0.65rem', fontSize: '1.1rem' }}>Current M1 Status</h2>
        <p className="torq-muted" style={{ margin: 0, maxWidth: '66ch' }}>
          TORQ is currently in Milestone M1 (local developer preview of Portal and Web shell). No
          hosted accounts, billing tiers, or external AI provider calls are active yet.
        </p>
      </section>
    </div>
  );
}
