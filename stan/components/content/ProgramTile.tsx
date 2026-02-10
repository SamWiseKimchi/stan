import Image from 'next/image';
import type { FeedEntry } from '@/lib/types';
import { safeImageUrl } from '@/lib/safeImageUrl';
import styles from './ProgramTile.module.css';

const PLACEHOLDER_SRC = '/assets/placeholder.png';

interface ProgramTileProps {
  entry: FeedEntry;
}

function getPosterUrl(entry: FeedEntry): string {
  const url = entry.images?.['Poster Art']?.url;
  const safe = safeImageUrl(url ?? null);
  return safe ?? PLACEHOLDER_SRC;
}

export default function ProgramTile({ entry }: ProgramTileProps) {
  const posterUrl = getPosterUrl(entry);

  return (
    <article className={styles.tile}>
      <div className={styles.posterWrap}>
        <Image
          src={posterUrl}
          alt={`Poster for ${entry.title}`}
          fill
          className={styles.poster}
          sizes="(max-width: 480px) 50vw, (max-width: 768px) 33vw, (max-width: 1200px) 25vw, 14vw"
        />
      </div>
      <p className={styles.title} title={entry.title}>
        {entry.title}
      </p>
    </article>
  );
}
