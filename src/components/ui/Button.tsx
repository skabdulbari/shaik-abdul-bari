import type { ReactNode } from 'react';
import styles from './Button.module.css';

type ButtonProps = {
  href: string;
  /** primary = gradient fill, ghost = outline */
  variant?: 'primary' | 'ghost';
  /** Open in a new tab (for files and other websites) */
  external?: boolean;
  children: ReactNode;
};

/** Rounded link styled as a button. */
export default function Button({ href, variant = 'primary', external, children }: ButtonProps) {
  return (
    <a
      href={href}
      className={`${styles.btn} ${styles[variant]}`}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      {children}
    </a>
  );
}
