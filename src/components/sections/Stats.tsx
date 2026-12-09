import { stats } from '@/data/profile';
import Counter from '@/components/ui/Counter';
import Reveal from '@/components/ui/Reveal';
import styles from './Stats.module.css';

/** The four number cards that overlap the bottom of the hero. */
export default function Stats() {
  return (
    <section className={styles.stats} aria-label="Highlights">
      {stats.map((stat) => (
        <Reveal key={stat.label} className={styles.stat}>
          <p className={styles.value}>
            <Counter to={stat.value} />
            {stat.suffix}
          </p>
          <p className={styles.label}>{stat.label}</p>
        </Reveal>
      ))}
    </section>
  );
}
