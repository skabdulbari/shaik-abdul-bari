import type { Skill } from '@/types/content';
import Reveal from './Reveal';
import styles from './Marquee.module.css';

type MarqueeProps = {
  skills: Skill[];
  /** Scroll direction of the row. */
  direction: 'left' | 'right';
  /** cyan icons (product skills) or pink icons (tech skills) */
  tone?: 'cyan' | 'pink';
  label: string;
};

/**
 * An endlessly scrolling row of skill pills. The list is rendered twice
 * so the loop is seamless; the copy is hidden from screen readers.
 */
export default function Marquee({ skills, direction, tone = 'cyan', label }: MarqueeProps) {
  const pill = (skill: Skill, key: string) => (
    <li key={key} className={`${styles.skill} ${tone === 'pink' ? styles.pink : ''}`}>
      <i aria-hidden="true">{skill.icon}</i>
      {skill.name}
    </li>
  );

  return (
    <Reveal className={styles.marquee} aria-label={label}>
      <div className={`${styles.track} ${direction === 'right' ? styles.toRight : styles.toLeft}`}>
        <ul className={styles.list}>{skills.map((s) => pill(s, s.name))}</ul>
        <ul className={styles.list} aria-hidden="true">
          {skills.map((s) => pill(s, `${s.name}-copy`))}
        </ul>
      </div>
    </Reveal>
  );
}
