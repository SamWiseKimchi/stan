import ContentSection from '@/components/layout/ContentSection';
import styles from './page.module.css';

export default function Home() {
  return (
    <div className={styles.page}>
      <ContentSection title="Popular Titles">
        <div className={styles.main} />
      </ContentSection>
    </div>
  );
}
