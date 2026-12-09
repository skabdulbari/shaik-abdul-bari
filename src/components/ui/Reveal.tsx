'use client';

import type { ElementType, HTMLAttributes, ReactNode } from 'react';
import { useInView } from '@/hooks/useInView';

type RevealProps = HTMLAttributes<HTMLElement> & {
  /** Which HTML tag to render, e.g. "div", "h2", "section". Default "div". */
  as?: ElementType;
  /** Direction the element slides in from. */
  from?: 'bottom' | 'left' | 'right';
  children: ReactNode;
};

/** Wraps content so it fades/slides in the first time it scrolls into view. */
export default function Reveal({ as = 'div', from = 'bottom', className, children, ...rest }: RevealProps) {
  const Tag = as;
  const { ref, inView } = useInView<HTMLElement>();

  const classes = [
    'reveal',
    from === 'left' && 'from-left',
    from === 'right' && 'from-right',
    inView && 'show',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <Tag ref={ref} className={classes} {...rest}>
      {children}
    </Tag>
  );
}
