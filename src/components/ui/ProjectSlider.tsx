'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import type { KeyboardEvent, TouchEvent } from 'react';
import type { Project } from '@/types/content';
import { prefersReducedMotion } from '@/hooks/useInView';
import ProjectSlide from './ProjectSlide';
import styles from './ProjectSlider.module.css';

const AUTOPLAY_MS = 5000;
const SWIPE_PX = 50;

/**
 * Carousel of project cards.
 * - Auto-advances every 5 seconds (pauses on hover, on keyboard focus, or with reduced motion)
 * - Arrow buttons, dots, keyboard ← / → and touch swipe
 */
export default function ProjectSlider({ projects }: { projects: Project[] }) {
  const total = projects.length;
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  // Bumped on every manual move so the autoplay timer restarts from zero.
  const [restartKey, setRestartKey] = useState(0);
  const touchStartX = useRef(0);

  const goTo = useCallback(
    (i: number) => {
      setIndex(((i % total) + total) % total);
      setRestartKey((k) => k + 1);
    },
    [total],
  );

  useEffect(() => {
    if (paused || total < 2 || prefersReducedMotion()) return;
    const timer = setInterval(() => setIndex((i) => (i + 1) % total), AUTOPLAY_MS);
    return () => clearInterval(timer);
  }, [paused, total, restartKey]);

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'ArrowLeft') goTo(index - 1);
    if (e.key === 'ArrowRight') goTo(index + 1);
  };

  const onTouchStart = (e: TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };
  const onTouchEnd = (e: TouchEvent) => {
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(dx) > SWIPE_PX) goTo(index + (dx < 0 ? 1 : -1));
  };

  return (
    <div
      className={styles.slider}
      role="region"
      aria-roledescription="carousel"
      aria-label="Featured projects"
      tabIndex={0}
      onKeyDown={onKeyDown}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      <div className={styles.slides} style={{ transform: `translateX(-${index * 100}%)` }}>
        {projects.map((project, i) => (
          <ProjectSlide
            key={project.title}
            project={project}
            number={i + 1}
            total={total}
            current={i === index}
          />
        ))}
      </div>

      <button className={`${styles.arrow} ${styles.prev}`} onClick={() => goTo(index - 1)} aria-label="Previous project">
        ❮
      </button>
      <button className={`${styles.arrow} ${styles.next}`} onClick={() => goTo(index + 1)} aria-label="Next project">
        ❯
      </button>

      <div className={styles.dots}>
        {projects.map((project, i) => (
          <button
            key={project.title}
            className={i === index ? styles.active : undefined}
            onClick={() => goTo(i)}
            aria-label={`Go to project ${i + 1}: ${project.title}`}
            aria-current={i === index}
          />
        ))}
      </div>
    </div>
  );
}
