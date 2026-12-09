import { Download } from 'lucide-react';
import styles from './DownloadIcon.module.css';

/** Download icon placed before a link's text. Inherits the text colour; decorative only. */
export default function DownloadIcon() {
  return <Download className={styles.icon} size={17} strokeWidth={2.2} aria-hidden="true" focusable="false" />;
}
