import { Fragment } from 'react';
import { aiFocusItems, aiWords, pipelineSteps } from '@/data/aiFocus';
import type { AiFocusItem } from '@/types/content';
import Chip from '@/components/ui/Chip';
import FloatingWords from '@/components/ui/FloatingWords';
import Reveal from '@/components/ui/Reveal';
import SectionTitle from '@/components/ui/SectionTitle';
import styles from './AiFocus.module.css';

function AiCard({ icon, title, text, tag }: AiFocusItem) {
  return (
    <Reveal className={styles.card}>
      <div className={styles.icon} aria-hidden="true">
        {icon}
      </div>
      <h3>{title}</h3>
      <p>{text}</p>
      <Chip tone="pink">{tag}</Chip>
    </Reveal>
  );
}

/** Animated "Data → Retrieve → LLM → Agent → Action" flow. */
function Pipeline({ steps }: { steps: string[] }) {
  return (
    <Reveal className={styles.pipeline} role="img" aria-label={`AI pipeline: ${steps.join(', ')}`}>
      {steps.map((step, i) => (
        <Fragment key={step}>
          {i > 0 && <div className={styles.arrow} />}
          <div className={styles.node} style={{ animationDelay: `${i}s` }}>
            {step}
          </div>
        </Fragment>
      ))}
    </Reveal>
  );
}

/** AI Focus panel. Shown inside the About section (no nav link of its own). */
export default function AiFocus() {
  return (
    <div className={styles.section}>
      <FloatingWords words={aiWords} variant="section" />
      <div className={styles.content}>
        <SectionTitle lead="AI" highlight="Focus" subtitle="Where product thinking meets Generative AI." />
        <div className={styles.grid}>
          {aiFocusItems.map((item) => (
            <AiCard key={item.title} {...item} />
          ))}
        </div>
        <Pipeline steps={pipelineSteps} />
      </div>
    </div>
  );
}
