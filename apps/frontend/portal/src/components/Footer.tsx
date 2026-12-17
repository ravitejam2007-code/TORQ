import Link from 'next/link';
import styles from './Footer.module.css';

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`torq-container ${styles.inner}`}>
        <span className="torq-mono">TORQ — BYOK-First AI Development Platform (M1 Alpha)</span>
        <nav className={styles.links} aria-label="Footer navigation">
          <Link href="/docs">Docs</Link>
          <Link href="/downloads">Downloads</Link>
          <Link href="/changelog">Changelog</Link>
          <Link href="/support">Support</Link>
          <Link href="/privacy">Privacy</Link>
          <Link href="/terms">Terms</Link>
        </nav>
      </div>
    </footer>
  );
}
