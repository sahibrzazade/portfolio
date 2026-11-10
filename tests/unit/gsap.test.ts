import { useGSAP } from '@gsap/react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { TextPlugin } from 'gsap/TextPlugin';
import { describe, expect, it, vi } from 'vitest';

describe('lib/gsap', () => {
  it('registers useGSAP, ScrollTrigger and TextPlugin on import', async () => {
    // ScrollTrigger defers its own setup without a window, so assert on the
    // registration call rather than on GSAP's internal plugin table.
    const register = vi.spyOn(gsap, 'registerPlugin');

    await import('@/lib/gsap');

    expect(register).toHaveBeenCalledWith(useGSAP, ScrollTrigger, TextPlugin);
  });

  it('re-exports the registered instances', async () => {
    const lib = await import('@/lib/gsap');

    expect(lib.gsap).toBe(gsap);
    expect(lib.ScrollTrigger).toBe(ScrollTrigger);
    expect(lib.useGSAP).toBe(useGSAP);
  });

  it('refreshes ScrollTrigger once fonts are ready', async () => {
    const { refreshScrollTriggersWhenFontsLoad } = await import('@/lib/gsap');
    const refresh = vi
      .spyOn(ScrollTrigger, 'refresh')
      .mockImplementation(() => {});
    let resolveFonts!: () => void;
    const fonts = {
      ready: new Promise<void>((resolve) => (resolveFonts = resolve)),
    } as unknown as FontFaceSet;

    const done = refreshScrollTriggersWhenFontsLoad({ fonts });
    expect(refresh).not.toHaveBeenCalled();

    resolveFonts();
    await done;
    expect(refresh).toHaveBeenCalledOnce();
  });

  it('does nothing without a document', async () => {
    const { refreshScrollTriggersWhenFontsLoad } = await import('@/lib/gsap');

    expect(refreshScrollTriggersWhenFontsLoad(null)).toBeUndefined();
  });
});
