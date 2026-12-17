'use client';

import { useCallback, useEffect, useState } from 'react';
import { fetchApiMeta } from '../lib/api-client';
import styles from './ApiStatusBanner.module.css';

export interface ApiStatusBannerProps {
  readonly apiBaseUrl: string;
}

type StatusState =
  | { readonly kind: 'loading' }
  | { readonly kind: 'connected'; readonly apiVersion: string; readonly productCount: number }
  | { readonly kind: 'error'; readonly message: string };

export function ApiStatusBanner({ apiBaseUrl }: ApiStatusBannerProps) {
  const [state, setState] = useState<StatusState>({ kind: 'loading' });

  const handleRefresh = useCallback(async () => {
    setState({ kind: 'loading' });
    const result = await fetchApiMeta(apiBaseUrl);
    if (result.ok) {
      setState({
        kind: 'connected',
        apiVersion: result.data.apiVersion,
        productCount: result.data.products.length,
      });
    } else {
      setState({ kind: 'error', message: result.message });
    }
  }, [apiBaseUrl]);

  useEffect(() => {
    const controller = new AbortController();
    void fetchApiMeta(apiBaseUrl, controller.signal).then((result) => {
      if (controller.signal.aborted) {
        return;
      }
      if (result.ok) {
        setState({
          kind: 'connected',
          apiVersion: result.data.apiVersion,
          productCount: result.data.products.length,
        });
      } else {
        setState({ kind: 'error', message: result.message });
      }
    });
    return () => controller.abort();
  }, [apiBaseUrl]);

  return (
    <section className={styles.banner} aria-live="polite" aria-label="Platform API status">
      <div className={styles.left}>
        <span
          className={`torq-badge ${
            state.kind === 'connected'
              ? 'torq-badge-accent'
              : state.kind === 'error'
                ? 'torq-badge-error'
                : ''
          }`}
        >
          {state.kind === 'loading'
            ? 'API: Checking'
            : state.kind === 'connected'
              ? `API ${state.apiVersion}: Online`
              : 'API: Offline'}
        </span>

        {state.kind === 'loading' ? (
          <span className="torq-muted">Connecting to {apiBaseUrl}...</span>
        ) : null}

        {state.kind === 'connected' ? (
          <span className="torq-muted">
            Verified live platform contract ({state.productCount} product surfaces registered).
          </span>
        ) : null}

        {state.kind === 'error' ? (
          <span className={styles.errorText} role="alert">
            {state.message} Start the backend API (`npm.cmd run dev:api`) and retry.
          </span>
        ) : null}
      </div>

      <button
        type="button"
        className="torq-btn"
        onClick={() => void handleRefresh()}
        disabled={state.kind === 'loading'}
      >
        Refresh Status
      </button>
    </section>
  );
}
