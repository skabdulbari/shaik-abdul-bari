import { pmDocuments } from '@/data/pmDocuments';
import type { PmDocument } from '@/types/content';
import { assetPath } from '@/lib/assetPath';
import DownloadIcon from '@/components/ui/DownloadIcon';
import Reveal from '@/components/ui/Reveal';
import Section from '@/components/ui/Section';
import SectionTitle from '@/components/ui/SectionTitle';
import styles from './PmDocuments.module.css';

function DocCard({ icon, title, description, pdf }: PmDocument) {
  return (
    <Reveal as="article" className={styles.card}>
      <div className={styles.top}>
        <span className={styles.icon} aria-hidden="true">
          {icon}
        </span>
        {!pdf && <span className={styles.soon}>Coming soon</span>}
      </div>
      <h3>{title}</h3>
      <p>{description}</p>
      {pdf ? (
        <a className={styles.download} href={assetPath(pdf)} target="_blank" rel="noopener noreferrer" download>
          <DownloadIcon />
          Download PDF
        </a>
      ) : (
        <span className={styles.disabled} aria-disabled="true">
          PDF not available yet
        </span>
      )}
    </Reveal>
  );
}

export default function PmDocuments() {
  return (
    <Section id="pm-documents">
      <SectionTitle
        lead="PM"
        highlight="Documents"
        // subtitle="Sample artefacts showing how I document requirements, scope and risk."
        subtitle="Loading..."

      />
      <div className={styles.grid}>
        {pmDocuments.map((doc) => (
          <DocCard key={doc.title} {...doc} />
        ))}
      </div>
    </Section>
  );
}
