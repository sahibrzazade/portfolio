import { describe, expect, it } from 'vitest';

import { contrastRatio, relativeLuminance } from '@/lib/contrast';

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
