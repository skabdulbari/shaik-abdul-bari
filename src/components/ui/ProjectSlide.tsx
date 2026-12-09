import type { Project } from '@/types/content';
import Chip from './Chip';
import RichText from './RichText';
import styles from './ProjectSlider.module.css';

type ProjectSlideProps = {
  project: Project;
  number: number;
  total: number;
  current: boolean;
};

/** One project card inside the slider. */
export default function ProjectSlide({ project, number, total, current }: ProjectSlideProps) {
  return (
    <article
      className={`${styles.slide} ${current ? styles.current : ''}`}
      aria-roledescription="slide"
      aria-label={`${number} of ${total}`}
      aria-hidden={!current}
    >
      <div className={styles.slideNum} aria-hidden="true">
        {String(number).padStart(2, '0')}
      </div>
      <Chip tone="blue">{project.badge}</Chip>
      <h3>{project.title}</h3>
      <p className={styles.stack}>{project.stack}</p>
      <p className={styles.desc}>
        <RichText text={project.description} />
      </p>
    </article>
  );
}
