import Link from 'next/link';
import ThemeToggle from '@/components/ThemeToggle';
import styles from './marketing.module.css';

export default function MarketingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className={styles.shell}>
      <header className={styles.header}>
        <Link href="/" className={styles.wordmark}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className={`${styles.wordmarkLogo} ${styles.logoDark}`}
            src="/brand/tagxr-logo-white-notm.svg"
            alt="TagXR"
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className={`${styles.wordmarkLogo} ${styles.logoLight}`}
            src="/brand/tagxr-logo-color-notm.svg"
            alt="TagXR"
          />
        </Link>
        <div className={styles.navRight}>
          <ThemeToggle />
          <Link href="/test" className={styles.navCta}>
            Join the test
          </Link>
        </div>
      </header>
      <div className={styles.main}>{children}</div>
      <footer className={styles.footer}>
        <Link href="/shop">Shop</Link>
        <Link href="/try">Open the experience</Link>
        <Link href="/marker">Print marker</Link>
      </footer>
    </div>
  );
}
