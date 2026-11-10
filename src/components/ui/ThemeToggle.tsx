'use client';

import { useSyncExternalStore } from 'react';

import { MoonIcon, PreferenceToggle } from '@/components/ui/PreferenceToggle';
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
    <PreferenceToggle
      label={ui.themeToggle}
      pressed={isDark}
      onToggle={toggle}
      icon={<MoonIcon />}
    />
  );
}
