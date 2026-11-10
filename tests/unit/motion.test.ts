import { describe, expect, it } from 'vitest';

import { motionTokens as t } from '@/lib/motion';

describe('motionTokens', () => {
  it('keeps reduced-mode fades within the SPEC limit (≤ 200ms)', () => {
    expect(t.reducedFadeDuration).toBeLessThanOrEqual(0.2);
    expect(t.reducedFadeDuration).toBeGreaterThan(0);
  });

  it('keeps the card stagger step within the SPEC limit (≤ 0.06s)', () => {
    expect(t.staggerStep).toBeLessThanOrEqual(0.06);
  });

  it('keeps the rise small enough to read as a fade (8–16px)', () => {
    expect(t.riseY).toBeGreaterThanOrEqual(8);
    expect(t.riseY).toBeLessThanOrEqual(16);
  });

  it('keeps the full reveal in the subtle 300–400ms range', () => {
    expect(t.revealDuration).toBeGreaterThanOrEqual(0.3);
    expect(t.revealDuration).toBeLessThanOrEqual(0.4);
  });
});
