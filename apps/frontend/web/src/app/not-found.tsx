import { getWebEnv } from '../lib/env';

export default function NotFound() {
  const { portalUrl } = getWebEnv();
  return (
    <div style={{ padding: '2rem' }}>
      <span className="torq-badge">404</span>
      <h1 style={{ margin: '0.75rem 0 0.5rem', fontSize: '1.4rem' }}>Workspace Route Not Found</h1>
      <a href={portalUrl} className="torq-btn torq-btn-primary">
        Return to TORQ Portal
      </a>
    </div>
  );
}
