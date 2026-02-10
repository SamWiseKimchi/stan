import ContentSection from '@/components/layout/ContentSection';
import TileCard from '@/components/home/TileCard';
import styles from './page.module.css';

export default function Home() {
  return (
    <div className={styles.page}>
      <ContentSection title="Popular Titles">
        <div className={styles.tileGrid}>
          <TileCard
            title="SERIES"
            subtitle="Popular Series"
            href="/series"
          />
          <TileCard
            title="MOVIES"
            subtitle="Popular Movies"
            href="/movies"
          />
        </div>
      </ContentSection>
    </div>
  );
}
