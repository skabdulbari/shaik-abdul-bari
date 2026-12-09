import type { ReactNode } from 'react';
import styles from './Chip.module.css';

type ChipProps = {
  children: ReactNode;
  /** cyan = outlined pill (About), pink = filled tag (AI cards), blue = filled badge (projects) */
  tone?: 'cyan' | 'pink' | 'blue';
};

/** Small rounded label. */
export default function Chip({ children, tone = 'cyan' }: ChipProps) {
  return <span className={`${styles.chip} ${styles[tone]}`}>{children}</span>;
}
