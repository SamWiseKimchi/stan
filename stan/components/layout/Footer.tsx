import Link from 'next/link';
import Image from 'next/image';
import styles from './Footer.module.css';

const Separator = () => {
  return (
    <span className={styles.sep} aria-hidden="true">
      |
    </span>
  );
};

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <nav className={styles.linksRow} aria-label="Footer navigation">
          <Link href="/">Home</Link>
          <Separator />
          <Link href="#terms">Terms and Conditions</Link>
          <Separator />
          <Link href="#privacy">Privacy Policy</Link>
          <Separator />
          <Link href="#collection">Collection Statement</Link>
          <Separator />
          <Link href="#help">Help</Link>
          <Separator />
          <Link href="#account">Manage Account</Link>
        </nav>
        <p className={styles.copyright}>
          Copyright © 2016 DEMO Streaming. All Rights Reserved.
        </p>
        <div className={styles.bottom}>
          <div className={styles.social}>
            <Link
              href="#facebook"
              aria-label="Facebook"
              rel="noopener noreferrer"
            >
              <Image
                src="/assets/social/facebook-white.svg"
                alt="Facebook"
                width={24}
                height={24}
              />
            </Link>
            <Link
              href="#twitter"
              aria-label="Twitter"
              rel="noopener noreferrer"
            >
              <Image
                src="/assets/social/twitter-white.svg"
                alt="Twitter"
                width={24}
                height={24}
              />
            </Link>
            <Link
              href="#instagram"
              aria-label="Instagram"
              rel="noopener noreferrer"
            >
              <Image
                src="/assets/social/instagram-white.svg"
                alt="Instagram"
                width={24}
                height={24}
              />
            </Link>
          </div>
          <div
            className={styles.stores}
            role="group"
            aria-label="App downloads"
          >
            <Link
              href="#appstore"
              rel="noopener noreferrer"
              aria-label="Download on the App Store"
            >
              <Image
                src="/assets/store/app-store.svg"
                alt="Download on the App Store"
                width={120}
                height={36}
              />
            </Link>
            <Link
              href="#playstore"
              rel="noopener noreferrer"
              aria-label="Get it on Google Play"
            >
              <Image
                src="/assets/store/play-store.svg"
                alt="Get it on Google Play"
                width={120}
                height={36}
              />
            </Link>
            <Link
              href="#windowsstore"
              rel="noopener noreferrer"
              aria-label="Get it from Microsoft"
            >
              <Image
                src="/assets/store/windows-store.svg"
                alt="Get it from Microsoft"
                width={120}
                height={36}
              />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
