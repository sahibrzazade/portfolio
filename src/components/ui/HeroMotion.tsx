'use client';

import { useRef, type ReactNode } from 'react';

import { useMotion } from '@/components/MotionProvider';
import { gsap, useGSAP } from '@/lib/gsap';
import { motionTokens as t } from '@/lib/motion';

/**
 * Hero entrance. Targets are marked in the server-rendered Hero:
 * - `[data-hero-command]`: typed out in full mode
 * - `[data-hero-reveal]`: fade (+ rise and stagger in full mode)
 * - `[data-hero-cursor]`: blinking cursor, full mode only
 *
 * The command and reveal targets are pre-hidden by CSS only while
 * `data-motion` is set (JS ran), with a CSS fallback that reveals them if this
 * never runs. Rebuilds (revert + rerun) when the motion mode changes.
 */
export function HeroMotion({ children }: { children: ReactNode }) {
  const scope = useRef<HTMLDivElement>(null);
  const { motion } = useMotion();

  useGSAP(
    () => {
      const q = gsap.utils.selector(scope);
      const [command] = q('[data-hero-command]');
      const reveal = q('[data-hero-reveal]');
      const [cursor] = q('[data-hero-cursor]');
      // Hydrating: wait for the real mode (CSS keeps the targets hidden).
      if (!command || !motion) return;

      if (motion === 'reduced') {
        // Final text, no movement, no cursor: a short opacity fade only.
        gsap.fromTo(
          [command, ...reveal],
          { opacity: 0 },
          {
            opacity: 1,
            duration: t.reducedFadeDuration,
            ease: t.reducedEase,
          },
        );
        return;
      }

      const text = command.textContent ?? '';
      gsap
        .timeline()
        .set(command, { text: '', opacity: 1 })
        .to(command, {
          text,
          duration: text.length / t.typeSpeed,
          ease: 'none',
        })
        .fromTo(
          reveal,
          { opacity: 0, y: t.riseY },
          {
            opacity: 1,
            y: 0,
            duration: t.revealDuration,
            ease: t.revealEase,
            stagger: t.staggerStep,
          },
          `+=${t.typePause}`,
        );

      if (cursor) {
        gsap.set(cursor, { display: 'inline-block' });
        gsap.to(cursor, {
          opacity: 0,
          duration: t.cursorBlink,
          ease: 'steps(1)',
          repeat: -1,
          yoyo: true,
        });
      }
    },
    { scope, dependencies: [motion], revertOnUpdate: true },
  );

  return <div ref={scope}>{children}</div>;
}
