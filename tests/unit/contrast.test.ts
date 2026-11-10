import { describe, expect, it } from 'vitest';

import {
  brandColors,
  CARD_BACKGROUNDS,
  contrastRatio,
  MIN_ICON_CONTRAST,
  relativeLuminance,
} from '@/lib/contrast';

describe('brandColors', () => {
  it('keeps black logos on light cards only', () => {
    expect(brandColors('000000')).toEqual({ light: '#000000' });
  });

  it('keeps bright logos on dark cards only', () => {
    expect(brandColors('#61DAFB')).toEqual({ dark: '#61DAFB' });
  });

  it('keeps mid-tone logos in both themes', () => {
    expect(brandColors('3178C6')).toEqual({
      light: '#3178C6',
      dark: '#3178C6',
    });
  });

  it('drops a color that equals the card background', () => {
    expect(brandColors(CARD_BACKGROUNDS.dark)).not.toHaveProperty('dark');
  });

  it('only returns colors that meet the minimum contrast', () => {
    for (const hex of ['000000', 'FFFFFF', '00FF74', 'DD2C00', '2D3748']) {
      for (const [theme, color] of Object.entries(brandColors(hex))) {
        const background =
          CARD_BACKGROUNDS[theme as keyof typeof CARD_BACKGROUNDS];
        expect(contrastRatio(color, background)).toBeGreaterThanOrEqual(
          MIN_ICON_CONTRAST,
        );
      }
    }
  });
});

describe('relativeLuminance', () => {
  it('returns 0 for black and 1 for white', () => {
    expect(relativeLuminance('#000000')).toBe(0);
    expect(relativeLuminance('#ffffff')).toBe(1);
  });

  it('accepts 3-digit hex', () => {
    expect(relativeLuminance('#fff')).toBe(1);
  });

  it('rejects invalid colors', () => {
    expect(() => relativeLuminance('#zzzzzz')).toThrow();
  });
});

describe('contrastRatio', () => {
  it('is 21 for black on white, in either order', () => {
    expect(contrastRatio('#000', '#fff')).toBeCloseTo(21);
    expect(contrastRatio('#fff', '#000')).toBeCloseTo(21);
  });

  it('is 1 for identical colors', () => {
    expect(contrastRatio('#3b82f6', '#3b82f6')).toBe(1);
  });
});
