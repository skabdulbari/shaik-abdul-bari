import { caseStudies, caseStudiesIntro } from '@/data/caseStudies';
import type { CaseStudy } from '@/types/content';
import { assetPath } from '@/lib/assetPath';
import DownloadIcon from '@/components/ui/DownloadIcon';
import Reveal from '@/components/ui/Reveal';
import RichText from '@/components/ui/RichText';
import Section from '@/components/ui/Section';
import SectionTitle from '@/components/ui/SectionTitle';
import styles from './CaseStudies.module.css';

const isTodo = (value: string) => value.trim().toUpperCase().startsWith('TODO');

/** Plain text with **bold** support, or a dashed placeholder if it still starts with TODO. */
function Field({ text }: { text: string }) {
  return isTodo(text) ? (
    <p className={styles.todo}>{text.replace(/^TODO:?\s*/i, 'To be added: ')}</p>
  ) : (
    <p>
      <RichText text={text} />
    </p>
  );
}

function CaseStudyCard({ study, index }: { study: CaseStudy; index: number }) {
  const { badge, title, oneLiner, whatIDid, result, keyInsight, skills, evidenceNote, pdf } = study;
  return (
    <Reveal as="article" className={styles.card}>
      <span className={styles.number} aria-hidden="true">
        {String(index + 1).padStart(2, '0')}
      </span>
      <p className={styles.badge}>{badge}</p>
      <h3>{title}</h3>
      <p className={styles.oneLiner}>{oneLiner}</p>

      <div className={styles.part}>
        <h4>What I did</h4>
        <Field text={whatIDid} />
      </div>

      {result && (
        <div className={`${styles.part} ${styles.result}`}>
          <h4>Result</h4>
          <Field text={result} />
        </div>
      )}

      <div className={`${styles.part} ${styles.insight}`}>
        <h4>Key insight</h4>
        <Field text={keyInsight} />
      </div>

      <div className={styles.part}>
        <h4>Skills</h4>
        <ul className={styles.skills}>
          {skills.map((skill) => (
            <li key={skill}>{skill}</li>
          ))}
        </ul>
      </div>

      <p className={styles.evidence}>
        <span aria-hidden="true">ⓘ </span>
        {evidenceNote}
      </p>

      {pdf && (
        <div className={styles.actions}>
          <a
            className={styles.primary}
            href={assetPath(pdf)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View PDF: ${title} (opens in a new tab)`}
          >
            View PDF
          </a>
          <a className={styles.ghost} href={assetPath(pdf)} download aria-label={`Download PDF: ${title}`}>
            <DownloadIcon />
            Download PDF
          </a>
        </div>
      )}
    </Reveal>
  );
}

export default function CaseStudies() {
  return (
    <Section id="case-studies" variant="alt">
      <SectionTitle lead="Case" highlight="Studies" subtitle={caseStudiesIntro} />
      <div className={styles.grid}>
        {caseStudies.map((study, i) => (
          <CaseStudyCard key={study.title} study={study} index={i} />
        ))}
      </div>
    </Section>
  );
}
