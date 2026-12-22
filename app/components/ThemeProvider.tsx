'use client';
import React, { createContext, useContext, useEffect, useState } from 'react';

type Theme = 'light' | 'dark';

interface ThemeContextValue {
  theme: Theme;
  mounted: boolean;
  toggle: () => void;
}

const ThemeContext = createContext<ThemeContextValue>({ theme: 'light', mounted: false, toggle: () => {} });

// The inline script in layout.tsx sets data-theme before first paint, so the
// page can render on the server; only the toggle waits for the resolved theme.
export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>('light');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const attr = document.documentElement.getAttribute('data-theme') as Theme | null;
    const saved = localStorage.getItem('theme') as Theme | null;
    const resolved = attr ?? saved ?? 'light';
    setTheme(resolved);
    document.documentElement.setAttribute('data-theme', resolved);
    setMounted(true);

    // Until the visitor picks a theme here, follow the one their device uses.
    const device = window.matchMedia('(prefers-color-scheme: dark)');
    const follow = () => {
      if (localStorage.getItem('theme')) return;
      const next: Theme = device.matches ? 'dark' : 'light';
      setTheme(next);
      document.documentElement.setAttribute('data-theme', next);
    };
    device.addEventListener('change', follow);
    return () => device.removeEventListener('change', follow);
  }, []);

  const toggle = () => {
    const next: Theme = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    localStorage.setItem('theme', next);
    document.documentElement.setAttribute('data-theme', next);
  };

  return (
    <ThemeContext.Provider value={{ theme, mounted, toggle }}>
      {children}
    </ThemeContext.Provider>
  );
}

export const useTheme = () => useContext(ThemeContext);
