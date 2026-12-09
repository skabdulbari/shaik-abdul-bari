import type { CSSProperties } from 'react';
import { journeySteps } from '@/data/journey';
import Reveal from '@/components/ui/Reveal';
import Section from '@/components/ui/Section';
import SectionTitle from '@/components/ui/SectionTitle';
import styles from './Journey.module.css';

/** Four career steps joined by a line that "fills up" when scrolled into view. */
export default function Journey() {
  return (
    <Section id="journey">
      <SectionTitle
        lead="My Career"
        highlight="Journey"
        subtitle="From writing code to shaping products: every step added a new lens."
      />

      <Reveal as="ol" className={styles.journey} data-journey="">
        {journeySteps.map((step, i) => (
          <li
            key={step.title}
            className={`${styles.step} ${step.isNext ? styles.next : ''}`}
            style={{ '--i': i } as CSSProperties}
          >
            <div className={styles.node} aria-hidden="true">
              <span>{step.icon}</span>
            </div>
            <h3>{step.title}</h3>
            <p className={styles.tag}>{step.tag}</p>
            <p className={styles.text}>{step.text}</p>
          </li>
        ))}
      </Reveal>
    </Section>
  );
}
