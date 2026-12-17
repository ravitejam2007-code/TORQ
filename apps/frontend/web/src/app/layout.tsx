import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import './globals.css';

export const metadata: Metadata = {
  title: 'TORQ Web — Workspace Shell',
  description: 'TORQ browser coding workspace foundation shell (Milestone M1).',
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <a href="#main-content" className="torq-skip-link">
          Skip to workspace
        </a>
        {children}
      </body>
    </html>
  );
}
