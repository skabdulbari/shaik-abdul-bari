import type { ReactNode } from 'react';
import styles from './Section.module.css';

type SectionProps = {
  id?: string;
  /** "alt" gives the slightly lighter background used by Skills and Projects. */
  variant?: 'default' | 'alt';
  className?: string;
  children: ReactNode;
};

/** Standard page section with consistent padding. */
export default function Section({ id, variant = 'default', className, children }: SectionProps) {
  const classes = [styles.section, variant === 'alt' && styles.alt, className].filter(Boolean).join(' ');
  return (
    <section id={id} className={classes}>
      {children}
    </section>
  );
}
