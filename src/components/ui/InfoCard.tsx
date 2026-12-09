import type { InfoCard as InfoCardData } from '@/types/content';
import styles from './InfoCard.module.css';

/** Small icon + title + line of text card (education, certification, location...). */
export default function InfoCard({ icon, title, text, image, details, tags, link }: InfoCardData) {
  return (
    <div className={styles.card}>
      {image ? (
        // Plain <img>: static export with unoptimized images, path already includes the base path.
        // eslint-disable-next-line @next/next/no-img-element
        <img className={styles.badge} src={image} alt={`${title} badge`} />
      ) : (
        <span className={styles.icon} aria-hidden="true">
          {icon}
        </span>
      )}
      <div>
        <h3>{title}</h3>
        <p>{text}</p>
        {details?.map((line) => (
          <p key={line} className={styles.detail}>
            {line}
          </p>
        ))}
        {tags && tags.length > 0 && (
          <ul className={styles.tags} aria-label="Topics covered">
            {tags.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>
        )}
        {link && (
          <a className={styles.link} href={link.href} target="_blank" rel="noopener noreferrer">
            <span>{link.label}</span>
            <svg className={styles.arrow} viewBox="0 0 16 16" width="12" height="12" aria-hidden="true">
              <path
                d="M5 11L11 5M6 5h5v5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>
        )}
      </div>
    </div>
  );
}
