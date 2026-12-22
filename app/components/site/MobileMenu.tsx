'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { LuMenu, LuX } from 'react-icons/lu';
import ThemeToggle from '../ThemeToggle';
import { RESUME_PATH } from '../../lib/site';

/** The header links on small screens, where they don't fit in a row. */
export default function MobileMenu({ links }: { links: { href: string; label: string }[] }) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const outside = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    const key = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setOpen(false);
      button.current?.focus();
    };
    document.addEventListener('pointerdown', outside);
    document.addEventListener('keydown', key);
    return () => {
      document.removeEventListener('pointerdown', outside);
      document.removeEventListener('keydown', key);
    };
  }, [open]);

  const Icon = open ? LuX : LuMenu;
  return (
    <div ref={root} className="md:hidden">
      <button
        ref={button}
        type="button"
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? 'Close menu' : 'Open menu'}
        onClick={() => setOpen(!open)}
        className="-mr-2 flex h-11 w-11 items-center justify-center text-2xl"
      >
        <Icon aria-hidden="true" />
      </button>
      <div
        id="mobile-menu"
        hidden={!open}
        className="absolute inset-x-0 top-full border-b px-5 pt-2 pb-5"
        style={{ background: 'var(--bg)', borderColor: 'var(--border)' }}
      >
        <ul className="text-xl font-bold">
          {links.map(({ href, label }) => (
            <li key={href}>
              <Link href={href} onClick={() => setOpen(false)} className="block py-3">
                {label}
              </Link>
            </li>
          ))}
          <li>
            <a href={RESUME_PATH} target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)} className="block py-3">
              Résumé (PDF)
            </a>
          </li>
        </ul>
        <div className="mt-3 flex items-center justify-between border-t pt-4" style={{ borderColor: 'var(--border)', color: 'var(--text-muted)' }}>
          Light or dark
          <ThemeToggle inline />
        </div>
      </div>
    </div>
  );
}
