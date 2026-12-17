import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { Footer } from '../components/Footer';
import { Header } from '../components/Header';
import './globals.css';

export const metadata: Metadata = {
  title: 'TORQ — BYOK-First AI Development Platform',
  description:
    'Discover and compare TORQ development environments: Web workspace, CLI, IDE, and Extensions backed by BYOK security controls.',
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        <a href="#main-content" className="torq-skip-link">
          Skip to main content
        </a>
        <Header />
        <main id="main-content" className="torq-container torq-page" style={{ flex: 1 }}>
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
