'use client';

import { useEffect, useSyncExternalStore } from 'react';
import { resolveTheme, THEME_STORAGE_KEY } from '@/lib/theme-preference.mjs';

const THEME_CHANGE_EVENT = 'resume-theme-change';

const applyTheme = (theme: 'light' | 'dark') => {
  document.documentElement.classList.toggle('dark', theme === 'dark');
  document.documentElement.style.colorScheme = theme;
  window.dispatchEvent(new Event(THEME_CHANGE_EVENT));
};

export default function SystemThemeSync() {
  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const syncTheme = () => {
      let storedTheme = null;
      try {
        storedTheme = window.localStorage.getItem(THEME_STORAGE_KEY);
      } catch {}
      applyTheme(resolveTheme(storedTheme, media.matches));
    };
    const syncStorage = (event: StorageEvent) => {
      if (event.key === THEME_STORAGE_KEY || event.key === null) syncTheme();
    };

    syncTheme();
    media.addEventListener('change', syncTheme);
    window.addEventListener('storage', syncStorage);
    return () => {
      media.removeEventListener('change', syncTheme);
      window.removeEventListener('storage', syncStorage);
    };
  }, []);

  return null;
}

const subscribeToTheme = (onChange: () => void) => {
  window.addEventListener(THEME_CHANGE_EVENT, onChange);
  return () => window.removeEventListener(THEME_CHANGE_EVENT, onChange);
};
const getThemeSnapshot = () => document.documentElement.classList.contains('dark');
const getServerThemeSnapshot = () => false;

export function ThemeToggle() {
  const isDark = useSyncExternalStore(subscribeToTheme, getThemeSnapshot, getServerThemeSnapshot);
  const nextTheme = isDark ? 'light' : 'dark';
  const label = isDark ? '月之亮面' : '月之暗面';
  const description = `切换到${label}（${isDark ? '浅' : '深'}色模式）`;

  const toggleTheme = () => {
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
    } catch {}
    applyTheme(nextTheme);
  };

  return (
    <button type="button" className="academic-theme-toggle" onClick={toggleTheme} aria-label={description} title={description}>
      <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        {isDark ? <><circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5" /></> : <path d="M20.9 13A9 9 0 0 1 11 3.1 9 9 0 1 0 20.9 13Z" />}
      </svg>
      <span>{label}</span>
    </button>
  );
}
