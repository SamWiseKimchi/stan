import Link from 'next/link';
import styles from './Header.module.css';

export default function Header() {
  return (
    <header className={styles.header} role="banner">
      <Link href="/" className={styles.logo} aria-label="DEMO Streaming - Home">
        DEMO Streaming
      </Link>
      <div className={styles.actions} role="group" aria-label="Account actions">
        <Link href="#" className={styles.logIn} aria-label="Log in">
          Log in
        </Link>
        <Link
          href="#"
          className={styles.trial}
          aria-label="Start your free trial"
        >
          Start your free trial
        </Link>
      </div>
    </header>
  );
}
