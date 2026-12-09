'use client';

import { useEffect, useState } from 'react';
import { prefersReducedMotion } from '@/hooks/useInView';
import styles from './Typewriter.module.css';

/** Types each word, pauses, deletes it, then moves to the next (loops forever). */
export default function Typewriter({ words }: { words: string[] }) {
  const [text, setText] = useState('');

  useEffect(() => {
    if (prefersReducedMotion()) {
      setText(words[0] ?? '');
      return;
    }

    let wordIndex = 0;
    let charIndex = 0;
    let deleting = false;
    let timer: ReturnType<typeof setTimeout>;

    const tick = () => {
      const word = words[wordIndex];
      setText(word.substring(0, charIndex));

      if (!deleting && charIndex < word.length) {
        charIndex++;
        timer = setTimeout(tick, 90);
      } else if (!deleting) {
        deleting = true;
        timer = setTimeout(tick, 1400);
      } else if (charIndex > 0) {
        charIndex--;
        timer = setTimeout(tick, 45);
      } else {
        deleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        timer = setTimeout(tick, 300);
      }
    };

    tick();
    return () => clearTimeout(timer);
  }, [words]);

  return (
    <>
      {/* Screen readers get the full list once instead of hearing every letter. */}
      <span className="sr-only">{words.join(', ')}</span>
      <span aria-hidden="true">
        {text}
        <span className={styles.caret}>|</span>
      </span>
    </>
  );
}
