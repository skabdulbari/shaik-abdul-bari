'use client';

import { useEffect, useRef, useState } from 'react';
import type { NavLink } from '@/types/content';
import styles from './Navbar.module.css';

type NavbarProps = { brand: string; links: NavLink[] };

/**
 * Fixed top navigation.
 * - Gets a dark blurred background after scrolling 40px
 * - On phones: ☰ opens the menu, ✕ closes it; tapping outside or pressing Esc also closes it
 */
export default function Navbar({ brand, links }: NavbarProps) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: PointerEvent) => {
      if (!headerRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  return (
    <header ref={headerRef} className={`${styles.navbar} ${scrolled || open ? styles.scrolled : ''}`}>
      <a href="#home" className={styles.logo}>
        {brand}
      </a>

      <button
        className={styles.menuBtn}
        onClick={() => setOpen((o) => !o)}
        aria-label={open ? 'Close menu' : 'Open menu'}
        aria-expanded={open}
        aria-controls="site-nav"
      >
        {open ? '✕' : '☰'}
      </button>

      <nav id="site-nav" className={`${styles.nav} ${open ? styles.open : ''}`} aria-label="Main">
        {links.map((link) => (
          <a
            key={link.label}
            href={link.href}
            className={link.cta ? styles.cta : undefined}
            onClick={() => setOpen(false)}
          >
            {link.label}
          </a>
        ))}
      </nav>
    </header>
  );
}
