import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import DownloadsPage from '../src/app/downloads/page';
import HomePage from '../src/app/page';
import SupportPage from '../src/app/support/page';
import { ApiStatusBanner } from '../src/components/ApiStatusBanner';
import { Header } from '../src/components/Header';
import { ProductExplorer } from '../src/components/ProductExplorer';

vi.mock('next/navigation', () => ({
  usePathname: () => '/',
}));

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

describe('@torq/portal', () => {
  it('renders Portal IA navigation links and responsive mobile menu toggle', () => {
    render(<Header />);

    for (const label of [
      'Overview',
      'Products',
      'Docs',
      'Downloads',
      'Changelog',
      'Support',
      'Account',
    ]) {
      expect(screen.getByRole('link', { name: label })).toBeTruthy();
    }

    const menuButton = screen.getByRole('button', { name: 'Open navigation menu' });
    fireEvent.click(menuButton);
    expect(screen.getByRole('navigation', { name: 'Mobile primary navigation' })).toBeTruthy();
  });

  it('renders overview product cards with Planned maturity and no fabricated downloads', () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('offline')));

    render(<HomePage />);
    expect(screen.getByRole('heading', { name: 'TORQ AI Development Platform' })).toBeTruthy();
    expect(screen.getAllByLabelText('Maturity status: Planned')).toHaveLength(4);
    expect(screen.getAllByRole('link', { name: 'Open Web Shell' }).length).toBeGreaterThanOrEqual(
      1,
    );

    cleanup();
    render(<DownloadsPage />);
    expect(screen.getByText(/No downloadable binaries are available yet/i)).toBeTruthy();

    cleanup();
    render(<SupportPage />);
    expect(screen.getByText(/Open Decision #18/i)).toBeTruthy();
  });

  it('filters product surfaces interactively', () => {
    render(<ProductExplorer webUrl="http://localhost:3001" />);
    expect(screen.getAllByRole('heading', { level: 3 })).toHaveLength(4);

    fireEvent.click(screen.getByRole('button', { name: 'CLI & IDE' }));
    expect(screen.getAllByRole('heading', { level: 3 })).toHaveLength(2);
    expect(screen.getByRole('heading', { name: 'TORQ CLI' })).toBeTruthy();
    expect(screen.getByRole('heading', { name: 'TORQ IDE' })).toBeTruthy();
  });

  it('shows loading, connected, and safe error states in ApiStatusBanner', async () => {
    const fetchMock = vi
      .fn()
      .mockRejectedValueOnce(new Error('Connection refused'))
      .mockResolvedValueOnce(
        new Response(
          JSON.stringify({
            apiVersion: 'v1',
            service: 'torq-api',
            maturityLabels: ['Planned', 'Experimental', 'Beta', 'Stable', 'Deprecated'],
            products: [],
          }),
          { status: 200, headers: { 'content-type': 'application/json' } },
        ),
      );
    vi.stubGlobal('fetch', fetchMock);

    render(<ApiStatusBanner apiBaseUrl="http://127.0.0.1:4000" />);

    await waitFor(() => {
      expect(screen.getByText('API: Offline')).toBeTruthy();
    });
    expect(screen.getByRole('alert').textContent).toContain('Connection refused');

    fireEvent.click(screen.getByRole('button', { name: 'Refresh Status' }));

    await waitFor(() => {
      expect(screen.getByText('API v1: Online')).toBeTruthy();
    });
  });
});
