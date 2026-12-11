'use client';
import React from 'react';
import { useTheme } from './ThemeProvider';
import { LuSun, LuMoon } from 'react-icons/lu';

export default function ThemeToggle({ inline = false }: { inline?: boolean }) {
  const { theme, mounted, toggle } = useTheme();
  const isDark = mounted && theme === 'dark';

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={mounted ? (isDark ? 'Switch to light mode' : 'Switch to dark mode') : 'Toggle light or dark mode'}
      className={`
        ${inline ? '' : 'fixed top-4 right-4 z-[60]'}
        h-10 w-10 shrink-0 rounded-full
        flex items-center justify-center
        border transition-all duration-200
        shadow-sm
        bg-[var(--bg-card)] border-[var(--border)]
        text-[var(--text-muted)]
        hover:text-[var(--amber-text)] hover:border-[var(--amber)]
      `}
    >
      {!mounted ? null : isDark
        ? <LuSun className="text-base" aria-hidden="true" />
        : <LuMoon className="text-base" aria-hidden="true" />
      }
    </button>
  );
}
