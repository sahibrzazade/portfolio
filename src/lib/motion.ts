/**
 * Shared motion tokens for every GSAP animation, so durations and easing stay
 * consistent. Values follow the ui-ux-pro-max "Subtle" scroll-reveal preset
 * and the SPEC limits (reduced fades ≤ 500ms, card stagger ≤ 0.06s).
 */
export const motionTokens = {
  /** Rise distance for reveals in full mode (px). Small, so it reads as a fade. */
  riseY: 12,
  /** Reveal duration in full mode (s). */
  revealDuration: 0.35,
  revealEase: 'power1.out',
  /** Opacity-only fade in reduced mode (s). */
  reducedFadeDuration: 0.5,
  reducedEase: 'none',
  /** Delay between staggered items in full mode (s). */
  staggerStep: 0.06,
  /** ScrollTrigger start: element top reaches 90% of the viewport height. */
  scrollStart: 'top 90%',
  /** Typewriter speed (characters per second). */
  typeSpeed: 16,
  /** Pause between the typed command and the hero reveal (s). */
  typePause: 0.1,
  /** Cursor blink half-period (s). */
  cursorBlink: 0.5,
} as const;
