import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { WorkbenchShell } from '../src/components/WorkbenchShell';

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

describe('@torq/web', () => {
  it('renders workbench panes, Portal link, and truthful deferred feature notices', () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('offline')));

    render(<WorkbenchShell portalUrl="http://localhost:3000" apiUrl="http://127.0.0.1:4000" />);

    expect(screen.getByRole('link', { name: '← TORQ Portal' }).getAttribute('href')).toBe(
      'http://localhost:3000',
    );
    expect(screen.getByRole('heading', { name: 'TORQ Web Workbench Foundation' })).toBeTruthy();
    expect(screen.getByRole('region', { name: 'Workspace explorer' })).toBeTruthy();
    expect(
      screen.getByRole('complementary', { name: 'AI context and consent panel' }),
    ).toBeTruthy();
    expect(
      screen.getByRole('button', { name: 'AI Requests Available in M4' }).hasAttribute('disabled'),
    ).toBe(true);
  });

  it('switches mobile pane tabs cleanly', () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('offline')));

    render(<WorkbenchShell portalUrl="http://localhost:3000" apiUrl="http://127.0.0.1:4000" />);

    const explorerTab = screen.getByRole('tab', { name: 'Explorer' });
    fireEvent.click(explorerTab);
    expect(explorerTab.getAttribute('aria-selected')).toBe('true');

    const assistantTab = screen.getByRole('tab', { name: 'AI & Context' });
    fireEvent.click(assistantTab);
    expect(assistantTab.getAttribute('aria-selected')).toBe('true');
  });

  it('displays API health error state and transitions to online on retry', async () => {
    const fetchMock = vi
      .fn()
      .mockRejectedValueOnce(new Error('API down'))
      .mockResolvedValueOnce(
        new Response(
          JSON.stringify({
            status: 'ok',
            service: 'torq-api',
            version: '0.1.0',
            apiVersion: 'v1',
            timestamp: '2026-12-16T12:00:00.000Z',
          }),
          { status: 200, headers: { 'content-type': 'application/json' } },
        ),
      );
    vi.stubGlobal('fetch', fetchMock);

    render(<WorkbenchShell portalUrl="http://localhost:3000" apiUrl="http://127.0.0.1:4000" />);

    await waitFor(() => {
      expect(screen.getByRole('alert').textContent).toContain('API down');
    });

    fireEvent.click(screen.getByRole('button', { name: 'Retry Health Check' }));

    await waitFor(() => {
      expect(screen.getByText(/API Status: Online \(v1 · v0\.1\.0\)/)).toBeTruthy();
    });
  });
});
