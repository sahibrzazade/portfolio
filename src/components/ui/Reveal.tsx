'use client';

import { useRef, type ReactNode } from 'react';

import { useMotion } from '@/components/MotionProvider';
import { gsap, useGSAP } from '@/lib/gsap';
import { motionTokens as t } from '@/lib/motion';

/**
 * Fades its content in when it scrolls into view (ui-ux-pro-max "Subtle"
 * scroll-reveal preset).
 *
 * - full: opacity 0→1 and a small rise, `power1.out`
 * - reduced: opacity only, ≤ 500ms, never a transform
 *
 * `toggleActions: 'play none none reverse'`: it plays when the top crosses
 * `top 90%` going down and reverses only when scrolling back up past that
 * line (the section is leaving at the bottom), so it never hides while being
 * read and doesn't re-trigger on every direction change.
 *
 * Content is visible in the server HTML; GSAP applies the hidden "from" state
 * only at runtime, so no-JS visitors and crawlers see everything. Rebuilds
 * when the motion mode changes.
 */
export function Reveal({
  children,
  stagger = false,
}: {
  children: ReactNode;
  /**
   * Animate the `[data-reveal-item]` descendants one after another instead of
   * the wrapper itself. Full mode uses `grid: 'auto'` so a CSS grid reveals
   * row by row; reduced mode fades them all at once (no stagger).
   */
  stagger?: boolean;
}) {
  const scope = useRef<HTMLDivElement>(null);
  const { motion } = useMotion();

  useGSAP(
    () => {
      const el = scope.current;
      // Hydrating: wait for the real mode before setting any "from" state.
      if (!el || !motion) return;

      const full = motion === 'full';
      const targets = stagger
        ? gsap.utils.toArray<HTMLElement>('[data-reveal-item]', el)
        : el;
      gsap.from(targets, {
        opacity: 0,
        ...(full && { y: t.riseY }),
        ...(full &&
          stagger && {
            stagger: { each: t.staggerStep, from: 'start', grid: 'auto' },
          }),
        duration: full ? t.revealDuration : t.reducedFadeDuration,
        ease: full ? t.revealEase : t.reducedEase,
        scrollTrigger: {
          trigger: el,
          start: t.scrollStart,
          toggleActions: 'play none none reverse',
        },
      });
    },
    { scope, dependencies: [motion, stagger], revertOnUpdate: true },
  );

  return <div ref={scope}>{children}</div>;
}
