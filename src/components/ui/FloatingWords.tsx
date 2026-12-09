import type { CSSProperties } from 'react';
import type { FloatingWord } from '@/types/content';
import styles from './FloatingWords.module.css';

type FloatingWordsProps = {
  words: FloatingWord[];
  /** "hero" = smaller cyan outline words, "section" = larger violet outline words. */
  variant?: 'hero' | 'section';
};

/** Decorative outlined AI keywords drifting in the background. */
export default function FloatingWords({ words, variant = 'hero' }: FloatingWordsProps) {
  return (
    <div className={`${styles.layer} ${styles[variant]}`} aria-hidden="true">
      {words.map(({ text, top, left, right, bottom, delay }) => (
        <span key={text} style={{ top, left, right, bottom, '--d': delay } as CSSProperties}>
          {text}
        </span>
      ))}
    </div>
  );
}
