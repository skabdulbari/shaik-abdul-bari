'use client';

import { useEffect, useState } from 'react';
import { prefersReducedMotion, useInView } from '@/hooks/useInView';

/** Counts up from 0 to `to` the first time it scrolls into view. */
export default function Counter({ to }: { to: number }) {
  const { ref, inView } = useInView<HTMLSpanElement>();
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (prefersReducedMotion()) {
      setValue(to);
      return;
    }
    const step = Math.max(1, Math.ceil(to / 50));
    let current = 0;
    const timer = setInterval(() => {
      current = Math.min(to, current + step);
      setValue(current);
      if (current >= to) clearInterval(timer);
    }, 30);
    return () => clearInterval(timer);
  }, [inView, to]);

  return <span ref={ref}>{value}</span>;
}
