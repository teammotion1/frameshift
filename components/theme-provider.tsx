'use client';

import { useEffect, useState } from 'react';

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');

  useEffect(() => {
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const nextTheme = prefersDark ? 'dark' : 'light';
    setTheme(nextTheme);
    document.documentElement.classList.toggle('dark', nextTheme === 'dark');
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  return (
    <div>
      <button
        type="button"
        aria-label="Toggle color theme"
        onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
        className="fixed bottom-5 right-5 z-50 inline-flex min-h-11 items-center rounded-full border border-ink/10 bg-white/80 px-4 py-2 text-sm text-ink shadow-soft backdrop-blur dark:border-white/10 dark:bg-night/80 dark:text-white"
      >
        {theme === 'light' ? 'Dark mode' : 'Light mode'}
      </button>
      {children}
    </div>
  );
}
