'use client';

import { useEffect, useRef } from 'react';
import styles from './Effects.module.css';

/** Soft violet glow that follows the mouse. Turned off on touch screens. */
export default function CursorGlow() {
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

    const onMove = (e: MouseEvent) => {
      const glow = glowRef.current;
      if (!glow) return;
      glow.style.opacity = '1';
      glow.style.transform = `translate(${e.clientX - 150}px, ${e.clientY - 150}px)`;
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  return <div ref={glowRef} className={styles.glow} aria-hidden="true" />;
}
