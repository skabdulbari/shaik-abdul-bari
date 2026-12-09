import { Mail } from 'lucide-react';
import type { ReactNode } from 'react';
import { profile } from '@/data/profile';
import { GitHubIcon, LinkedInIcon } from '@/components/ui/BrandIcons';
import styles from './Footer.module.css';

type Social = { label: string; href: string; icon: ReactNode; external: boolean };

/** Same URLs as the Contact section (both read from data/profile.ts). */
const socials: Social[] = [
  { label: 'LinkedIn', href: profile.linkedin, icon: <LinkedInIcon />, external: true },
  { label: 'GitHub', href: profile.github, icon: <GitHubIcon />, external: true },
  {
    label: 'Email',
    href: `mailto:${profile.email}`,
    icon: <Mail size={18} strokeWidth={2} aria-hidden="true" focusable="false" />,
    external: false,
  },
];

export default function Footer({ name, location }: { name: string; location: string }) {
  return (
    <footer className={styles.footer}>
      <ul className={styles.socials}>
        {socials.map(({ label, href, icon, external }) => (
          <li key={label}>
            <a
              href={href}
              aria-label={label}
              title={label}
              {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            >
              {icon}
              <span className={styles.label}>{label}</span>
            </a>
          </li>
        ))}
      </ul>
      <p>
        {name} | {location}
      </p>
    </footer>
  );
}
