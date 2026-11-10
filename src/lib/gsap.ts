'use client';

import { useGSAP } from '@gsap/react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { TextPlugin } from 'gsap/TextPlugin';

/**
 * Single place that registers GSAP plugins. Animated components import
 * `gsap`, `ScrollTrigger` and `useGSAP` from here, never from 'gsap' directly,
 * so registration always happens before first use.
 */
gsap.registerPlugin(useGSAP, ScrollTrigger, TextPlugin);

/**
 * Web fonts swap in after first layout and shift everything below them, which
 * leaves ScrollTrigger's cached start/end positions stale (a trigger that
 * never fires keeps its content at opacity 0). Recalculate once fonts settle.
 */
export function refreshScrollTriggersWhenFontsLoad(
  doc: Pick<Document, 'fonts'> | null = typeof document === 'undefined'
    ? null
    : document,
): Promise<void> | undefined {
  return doc?.fonts?.ready.then(() => {
    ScrollTrigger.refresh();
  });
}

refreshScrollTriggersWhenFontsLoad();

export { gsap, ScrollTrigger, TextPlugin, useGSAP };
