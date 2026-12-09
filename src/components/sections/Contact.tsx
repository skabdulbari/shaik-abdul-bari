import { contactLinks } from '@/data/profile';
import { GitHubIcon, LinkedInIcon } from '@/components/ui/BrandIcons';
import DownloadIcon from '@/components/ui/DownloadIcon';
import Reveal from '@/components/ui/Reveal';
import Section from '@/components/ui/Section';
import SectionTitle from '@/components/ui/SectionTitle';
import styles from './Contact.module.css';

export default function Contact() {
  return (
    <Section id="contact" className={styles.contact}>
      <SectionTitle lead="Let's" highlight="Connect" />
      <Reveal as="p" className={styles.text}>
        Interested in working together or have a product to build? I&apos;d love to hear from you.
      </Reveal>
      <Reveal className={styles.links}>
        {contactLinks.map(({ label, href, icon, external, isDownload, brand }) => (
          <a key={href} href={href} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
            {isDownload && <DownloadIcon />}
            {brand === 'linkedin' && <LinkedInIcon className={styles.brand} />}
            {brand === 'github' && <GitHubIcon className={styles.brand} />}
            {icon && <span aria-hidden="true">{icon} </span>}
            {label}
          </a>
        ))}
      </Reveal>
    </Section>
  );
}
