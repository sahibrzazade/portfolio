import { describe, expect, it } from 'vitest';

import {
  MOTION_STORAGE_KEY,
  preferencesScript,
  THEME_STORAGE_KEY,
} from '@/lib/preferences-script';

type Env = {
  stored?: Record<string, string>;
  storageThrows?: boolean;
  prefersReduced?: boolean;
  matchMediaMissing?: boolean;
};

/** Runs the inline script against a fake document/window and returns <html>'s attributes. */
function run(env: Env = {}): Record<string, string> {
  const attributes: Record<string, string> = { 'data-theme': 'dark' };
  const document = {
    documentElement: {
      setAttribute: (name: string, value: string) => {
        attributes[name] = value;
      },
    },
  };
  const localStorage = {
    getItem: (key: string) => {
      if (env.storageThrows) throw new Error('SecurityError');
      return env.stored?.[key] ?? null;
    },
  };
  const window = env.matchMediaMissing
    ? {}
    : { matchMedia: () => ({ matches: env.prefersReduced ?? false }) };

  new Function('document', 'localStorage', 'window', preferencesScript)(
    document,
    localStorage,
    window,
  );
  return attributes;
}

describe('preferencesScript', () => {
  it('keeps the default theme and follows the OS motion setting', () => {
    expect(run()).toEqual({ 'data-theme': 'dark', 'data-motion': 'full' });
    expect(run({ prefersReduced: true })['data-motion']).toBe('reduced');
  });

  it('applies a stored theme', () => {
    expect(
      run({ stored: { [THEME_STORAGE_KEY]: 'light' } })['data-theme'],
    ).toBe('light');
  });

  it('lets a stored motion choice override the OS setting', () => {
    expect(
      run({ stored: { [MOTION_STORAGE_KEY]: 'full' }, prefersReduced: true })[
        'data-motion'
      ],
    ).toBe('full');
    expect(
      run({ stored: { [MOTION_STORAGE_KEY]: 'reduced' } })['data-motion'],
    ).toBe('reduced');
  });

  it('ignores invalid stored values', () => {
    const attrs = run({
      stored: { [THEME_STORAGE_KEY]: 'pink', [MOTION_STORAGE_KEY]: 'fast' },
      prefersReduced: true,
    });
    expect(attrs).toEqual({ 'data-theme': 'dark', 'data-motion': 'reduced' });
  });

  it('still sets data-motion when storage is blocked', () => {
    expect(run({ storageThrows: true, prefersReduced: true })).toEqual({
      'data-theme': 'dark',
      'data-motion': 'reduced',
    });
  });

  it('falls back to full motion without matchMedia', () => {
    expect(run({ matchMediaMissing: true })['data-motion']).toBe('full');
  });
});
