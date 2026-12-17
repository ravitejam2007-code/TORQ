import { PRODUCT_CATALOG } from '@torq/shared';
import { ProductExplorer } from '../../components/ProductExplorer';
import { getPortalEnv } from '../../lib/env';

export default function ProductsPage() {
  const { webUrl } = getPortalEnv();

  return (
    <div style={{ display: 'grid', gap: '2rem' }}>
      <header>
        <h1 style={{ margin: '0 0 0.5rem', fontSize: '1.75rem' }}>TORQ Products</h1>
        <p className="torq-muted" style={{ margin: 0, maxWidth: '68ch' }}>
          Compare TORQ surfaces across browser, terminal, desktop, and editor extensions. All
          uncompleted interactive clients remain labeled <span className="torq-mono">Planned</span>.
        </p>
      </header>

      <ProductExplorer webUrl={webUrl} />

      <section className="torq-surface" style={{ padding: '1.25rem', overflowX: 'auto' }}>
        <h2 style={{ margin: '0 0 0.85rem', fontSize: '1.15rem' }}>Surface Comparison Matrix</h2>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.875rem' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid var(--torq-border)', textAlign: 'left' }}>
              <th style={{ padding: '0.6rem 0.75rem' }}>Surface</th>
              <th style={{ padding: '0.6rem 0.75rem' }}>Maturity</th>
              <th style={{ padding: '0.6rem 0.75rem' }}>Target Milestone</th>
              <th style={{ padding: '0.6rem 0.75rem' }}>Downloads</th>
            </tr>
          </thead>
          <tbody>
            {PRODUCT_CATALOG.map((item) => (
              <tr key={item.slug} style={{ borderBottom: '1px solid var(--torq-border)' }}>
                <td style={{ padding: '0.65rem 0.75rem', fontWeight: 600 }}>{item.name}</td>
                <td style={{ padding: '0.65rem 0.75rem' }}>
                  <span className="torq-badge">{item.maturity}</span>
                </td>
                <td style={{ padding: '0.65rem 0.75rem' }} className="torq-mono">
                  {item.plannedMilestone}
                </td>
                <td style={{ padding: '0.65rem 0.75rem' }} className="torq-muted">
                  {item.downloadsAvailable ? 'Available' : 'Not published'}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
}
