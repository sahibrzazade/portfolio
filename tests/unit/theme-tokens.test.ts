import { readFileSync } from 'node:fs';

import { describe, expect, it } from 'vitest';

import { CARD_BACKGROUNDS, contrastRatio } from '@/lib/contrast';

const css = readFileSync(
  new URL('../../src/app/globals.css', import.meta.url),
  'utf8',
);

function readTokens(theme: 'light' | 'dark'): Record<string, string> {
  const block = [...css.matchAll(/([^{}]+)\{([^{}]*)\}/g)].find(
    ([, selector]) => selector.includes(`[data-theme='${theme}']`),
  );
  if (!block) throw new Error(`No token block for ${theme} theme`);

  return Object.fromEntries(
    [...block[2].matchAll(/--([\w-]+):\s*(#[0-9a-f]{3,6})\s*;/gi)].map(
      ([, name, value]) => [name, value],
    ),
  );
}

// [text token, background token, minimum ratio]
const PAIRS: [string, string, number][] = [
  ['foreground', 'background', 4.5],
  ['foreground', 'card', 4.5],
  ['muted-foreground', 'background', 4.5],
  ['muted-foreground', 'card', 4.5],
  ['muted-foreground', 'muted', 4.5],
  ['accent', 'background', 4.5],
  ['accent', 'card', 4.5],
  ['accent-foreground', 'accent', 4.5],
  ['ring', 'background', 3],
];

describe.each(['light', 'dark'] as const)('%s theme tokens', (theme) => {
  const tokens = readTokens(theme);

  it.each(PAIRS)('%s on %s meets %s:1', (text, background, minimum) => {
    expect(tokens[text], `missing --${text}`).toBeDefined();
    expect(tokens[background], `missing --${background}`).toBeDefined();
    expect(
      contrastRatio(tokens[text], tokens[background]),
    ).toBeGreaterThanOrEqual(minimum);
  });

  it('matches CARD_BACKGROUNDS used for icon contrast', () => {
    expect(tokens.card?.toLowerCase()).toBe(CARD_BACKGROUNDS[theme]);
  });
});
