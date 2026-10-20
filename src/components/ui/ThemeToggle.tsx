'use client';

import { useSyncExternalStore } from 'react';

import { ui } from '@/content/site';
import {
  DEFAULT_THEME,
  THEME_STORAGE_KEY,
  type Theme,
} from '@/lib/preferences-script';

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['data-theme'],
  });
  return () => observer.disconnect();
}

function getTheme(): Theme {
  return document.documentElement.dataset.theme === 'light' ? 'light' : 'dark';
}

function getServerTheme(): Theme {
  return DEFAULT_THEME;
}

export function ThemeToggle() {
  const theme = useSyncExternalStore(subscribe, getTheme, getServerTheme);
  const isDark = theme === 'dark';

  function toggle() {
    const next: Theme = isDark ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      // Storage blocked: the choice still applies for this page view.
    }
  }

  return (
    <button
      type="button"
      aria-pressed={isDark}
      onClick={toggle}
      className="inline-flex min-h-11 items-center gap-2 rounded border border-border px-3 font-mono text-sm text-muted-foreground transition-colors hover:border-accent hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
    >
      <span aria-hidden="true">[{isDark ? 'x' : ' '}]</span>
      {ui.themeToggle}
    </button>
  );
}
