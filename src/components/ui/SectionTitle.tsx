import Reveal from './Reveal';
import styles from './SectionTitle.module.css';

type SectionTitleProps = {
  /** Plain part of the heading, e.g. "About" */
  lead: string;
  /** Gradient part of the heading, e.g. "Me" */
  highlight: string;
  subtitle?: string;
};

/** Centered section heading with the gradient underline, plus optional subtitle. */
export default function SectionTitle({ lead, highlight, subtitle }: SectionTitleProps) {
  return (
    <>
      <Reveal as="h2" className={styles.title}>
        {lead} <span className="grad">{highlight}</span>
      </Reveal>
      {subtitle && (
        <Reveal as="p" className={styles.subtitle}>
          {subtitle}
        </Reveal>
      )}
    </>
  );
}
