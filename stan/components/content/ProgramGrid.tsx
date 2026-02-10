import type { FeedEntry } from '@/lib/types';
import ProgramTile from './ProgramTile';
import styles from './ProgramGrid.module.css';

interface ProgramGridProps {
  entries: FeedEntry[];
}

export default function ProgramGrid({ entries }: ProgramGridProps) {
  return (
    <ul className={styles.grid} role="list">
      {entries.map((entry) => (
        <li key={`${entry.title}-${entry.releaseYear}`}>
          <ProgramTile entry={entry} />
        </li>
      ))}
    </ul>
  );
}
