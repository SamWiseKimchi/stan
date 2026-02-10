import { useId } from 'react';
import styles from './ContentSection.module.css';

interface ContentSectionProps {
  /** Section title (used as heading and accessible name) */
  title: string;
  /** Optional id for the section (e.g. for in-page links) */
  id?: string;
  children: React.ReactNode;
}

export default function ContentSection({
  title,
  id,
  children,
}: ContentSectionProps) {
  const generatedId = useId();
  const headingId = id ? `${id}-heading` : generatedId;
  return (
    <section
      className={styles.section}
      id={id}
      aria-labelledby={headingId}
    >
      <h2 id={headingId} className={styles.titleBar}>
        {title}
      </h2>
      <div className={styles.content}>{children}</div>
    </section>
  );
}
