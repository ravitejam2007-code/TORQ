import { CHANGELOG_ENTRIES } from '@torq/shared';

export default function ChangelogPage() {
  return (
    <div style={{ display: 'grid', gap: '1.5rem' }}>
      <header>
        <h1 style={{ margin: '0 0 0.5rem', fontSize: '1.75rem' }}>Changelog</h1>
        <p className="torq-muted" style={{ margin: 0 }}>
          Verified repository and platform milestone updates.
        </p>
      </header>

      <div style={{ display: 'grid', gap: '1rem' }}>
        {CHANGELOG_ENTRIES.map((entry) => (
          <article key={entry.id} className="torq-surface" style={{ padding: '1.5rem' }}>
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'space-between',
                gap: '0.5rem',
                marginBottom: '0.6rem',
              }}
            >
              <span className="torq-badge torq-badge-accent">{entry.version}</span>
              <time
                dateTime={entry.date}
                className="torq-mono torq-muted"
                style={{ fontSize: '0.825rem' }}
              >
                {entry.date}
              </time>
            </div>
            <h2 style={{ margin: '0 0 0.5rem', fontSize: '1.15rem' }}>{entry.title}</h2>
            <p className="torq-muted" style={{ margin: '0 0 0.75rem' }}>
              {entry.summary}
            </p>
            <ul className="torq-muted" style={{ margin: 0, paddingLeft: '1.2rem' }}>
              {entry.changes.map((change) => (
                <li key={change}>{change}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </div>
  );
}
