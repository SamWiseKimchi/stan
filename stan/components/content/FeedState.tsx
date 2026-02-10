'use client';

import styles from './FeedState.module.css';

type FeedStateProps =
  | { status: 'loading' }
  | { status: 'error'; error: Error; onRetry: () => void }
  | { status: 'empty' };

export default function FeedState(props: FeedStateProps) {
  if (props.status === 'loading') {
    return (
      <div className={styles.wrapper} role="status" aria-live="polite">
        <div className={styles.spinner} aria-hidden />
        <p className={styles.loadingText}>Loading...</p>
      </div>
    );
  }

  if (props.status === 'error') {
    return (
      <div className={styles.wrapper} role="alert">
        <p className={styles.errorText}>
          {props.error.message || 'Something went wrong.'}
        </p>
        <button
          type="button"
          className={styles.retry}
          onClick={props.onRetry}
          aria-label="Retry loading"
        >
          Try again
        </button>
      </div>
    );
  }

  return (
    <div className={styles.wrapper}>
      <p className={styles.emptyText}>No titles found.</p>
    </div>
  );
}
