import Link from 'next/link';
import Image from 'next/image';
import styles from './TileCard.module.css';

interface TileCardProps {
  /** Main label on the tile (e.g. "SERIES") */
  title: string;
  /** Text below the tile (e.g. "Popular Series") */
  subtitle: string;
  /** Link destination */
  href: string;
  /** Optional image src; defaults to placeholder */
  imageSrc?: string;
}

const DEFAULT_IMAGE = '/assets/placeholder.png';

export default function TileCard({
  title,
  subtitle,
  href,
  imageSrc = DEFAULT_IMAGE,
}: TileCardProps) {
  return (
    <div className={styles.wrapper}>
      <Link
        href={href}
        className={styles.card}
        aria-label={`${subtitle} - ${title}`}
      >
        <Image
          src={imageSrc}
          alt=""
          fill
          className={styles.image}
          sizes="(max-width: 640px) 100vw, 50vw"
        />
        <span className={styles.label}>{title}</span>
      </Link>
      <p className={styles.subtitle}>{subtitle}</p>
    </div>
  );
}
