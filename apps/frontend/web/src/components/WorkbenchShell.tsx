'use client';

import { useCallback, useEffect, useState } from 'react';
import { fetchApiHealth } from '../lib/api-client';
import styles from './WorkbenchShell.module.css';

export interface WorkbenchShellProps {
  readonly portalUrl: string;
  readonly apiUrl: string;
}

type PaneId = 'explorer' | 'workspace' | 'assistant';

type ApiHealthState =
  | { readonly kind: 'loading' }
  | { readonly kind: 'connected'; readonly version: string; readonly apiVersion: string }
  | { readonly kind: 'error'; readonly message: string };

export function WorkbenchShell({ portalUrl, apiUrl }: WorkbenchShellProps) {
  const [activePane, setActivePane] = useState<PaneId>('workspace');
  const [health, setHealth] = useState<ApiHealthState>({ kind: 'loading' });

  const handleRefresh = useCallback(async () => {
    setHealth({ kind: 'loading' });
    const result = await fetchApiHealth(apiUrl);
    if (result.ok) {
      setHealth({
        kind: 'connected',
        version: result.data.version,
        apiVersion: result.data.apiVersion,
      });
    } else {
      setHealth({ kind: 'error', message: result.message });
    }
  }, [apiUrl]);

  useEffect(() => {
    const controller = new AbortController();
    void fetchApiHealth(apiUrl, controller.signal).then((result) => {
      if (controller.signal.aborted) {
        return;
      }
      if (result.ok) {
        setHealth({
          kind: 'connected',
          version: result.data.version,
          apiVersion: result.data.apiVersion,
        });
      } else {
        setHealth({ kind: 'error', message: result.message });
      }
    });
    return () => controller.abort();
  }, [apiUrl]);

  return (
    <div className={styles.shell}>
      <header className={styles.topBar}>
        <div className={styles.topLeft}>
          <a href={portalUrl} className="torq-btn">
            ← TORQ Portal
          </a>
          <span className={styles.brand}>TORQ WEB</span>
          <span className="torq-badge">Planned — M1 Shell</span>
        </div>

        <div className={styles.topRight}>
          <span className="torq-badge">Workspace: None (M2)</span>
          <span className="torq-badge">Provider / BYOK: Deferred (M3)</span>
          <button
            type="button"
            className="torq-btn"
            onClick={() => void handleRefresh()}
            disabled={health.kind === 'loading'}
          >
            Refresh API Status
          </button>
        </div>
      </header>

      {health.kind === 'error' ? (
        <div className={styles.errorBox} role="alert">
          <span>
            Backend API unreachable ({apiUrl}): {health.message}
          </span>
          <button type="button" className="torq-btn" onClick={() => void handleRefresh()}>
            Retry Health Check
          </button>
        </div>
      ) : null}

      <div className={styles.mobileTabs} role="tablist" aria-label="Workbench panes">
        {(
          [
            { id: 'explorer', label: 'Explorer' },
            { id: 'workspace', label: 'Workspace' },
            { id: 'assistant', label: 'AI & Context' },
          ] as const
        ).map((tab) => {
          const selected = activePane === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={selected}
              className={`torq-btn ${selected ? 'torq-btn-primary' : ''}`}
              onClick={() => setActivePane(tab.id)}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      <main id="main-content" className={styles.grid}>
        <section
          aria-label="Workspace explorer"
          className={`${styles.pane} ${activePane !== 'explorer' ? styles.hiddenMobile : ''}`}
        >
          <h2 className={styles.paneTitle}>Explorer</h2>
          <div className={styles.card}>
            <span className="torq-badge">Empty State — M2</span>
            <p className={styles.muted} style={{ marginTop: '0.65rem', marginBottom: 0 }}>
              No project workspace is loaded in M1. Sample project onboarding and safe file
              create/open/edit/rename/delete operations are scheduled for <strong>M2</strong>.
            </p>
          </div>
        </section>

        <section
          aria-label="Editor and workspace shell"
          className={`${styles.pane} ${activePane !== 'workspace' ? styles.hiddenMobile : ''}`}
        >
          <h2 className={styles.paneTitle}>Workspace Shell</h2>
          <div className={styles.card}>
            <span className="torq-badge torq-badge-accent">M1 Foundation Shell</span>
            <h1 style={{ fontSize: '1.35rem', margin: '0.75rem 0 0.5rem' }}>
              TORQ Web Workbench Foundation
            </h1>
            <p className={styles.muted} style={{ margin: '0 0 0.85rem' }}>
              This shell establishes the distinct Web surface, Obsidian Mono tokens, responsive
              workbench panes, and Platform API health connectivity. Interactive coding features are
              explicitly deferred by roadmap milestone:
            </p>
            <ul className={styles.list}>
              <li>
                <strong>M2:</strong> CodeMirror 6 (MIT) editor, sample project, and file CRUD.
              </li>
              <li>
                <strong>M3:</strong> Session auth and server-side AES-256-GCM BYOK credential vault.
              </li>
              <li>
                <strong>M4:</strong> Inspectable context manifest, SSE streaming, and diff review.
              </li>
            </ul>
          </div>
        </section>

        <aside
          aria-label="AI context and consent panel"
          className={`${styles.pane} ${styles.paneLast} ${
            activePane !== 'assistant' ? styles.hiddenMobile : ''
          }`}
        >
          <h2 className={styles.paneTitle}>AI &amp; Context</h2>
          <div className={styles.card}>
            <span className="torq-badge">Consent Gate — M3/M4</span>
            <p className={styles.muted} style={{ marginTop: '0.65rem' }}>
              Zero prompts or files are ever transmitted automatically. Explicit context selection
              and model execution require BYOK setup in <strong>M3–M4</strong>.
            </p>
            <button type="button" className="torq-btn" disabled aria-disabled="true">
              AI Requests Available in M4
            </button>
          </div>
        </aside>
      </main>

      <footer className={styles.statusBar} aria-live="polite">
        <div>
          <span>
            API Status:{' '}
            {health.kind === 'loading'
              ? 'Checking...'
              : health.kind === 'connected'
                ? `Online (${health.apiVersion} · v${health.version})`
                : 'Offline'}
          </span>
        </div>
        <div>
          <span>TORQ Web Shell · No local credential storage</span>
        </div>
      </footer>
    </div>
  );
}
