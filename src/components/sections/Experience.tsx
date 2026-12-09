import { jobs } from '@/data/experience';
import type { Job } from '@/types/content';
import Reveal from '@/components/ui/Reveal';
import RichText from '@/components/ui/RichText';
import Section from '@/components/ui/Section';
import SectionTitle from '@/components/ui/SectionTitle';
import styles from './Experience.module.css';

function TimelineItem({ role, company, dates, summary, points, moreHighlights }: Job) {
  return (
    <Reveal as="li" className={styles.item}>
      <div className={styles.dot} aria-hidden="true" />
      <article className={styles.card}>
        <div className={styles.head}>
          <div>
            <h3>{role}</h3>
            <p className={styles.company}>{company}</p>
          </div>
          <span className={styles.date}>{dates}</span>
        </div>
        {summary && <p className={styles.summary}>{summary}</p>}
        <ul>
          {points.map((point) => (
            <li key={point.slice(0, 40)}>
              <RichText text={point} />
            </li>
          ))}
        </ul>
        {moreHighlights && moreHighlights.length > 0 && (
          // Native <details>: collapsed by default, keyboard accessible, no JavaScript needed.
          <details className={styles.more}>
            <summary>More highlights</summary>
            <ul>
              {moreHighlights.map((point) => (
                <li key={point.slice(0, 40)}>
                  <RichText text={point} />
                </li>
              ))}
            </ul>
          </details>
        )}
      </article>
    </Reveal>
  );
}

export default function Experience() {
  return (
    <Section id="experience">
      <SectionTitle lead="Work" highlight="Experience" />
      <ol className={styles.timeline}>
        {jobs.map((job) => (
          <TimelineItem key={job.role} {...job} />
        ))}
      </ol>
    </Section>
  );
}
