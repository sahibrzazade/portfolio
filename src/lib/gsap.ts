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

export { gsap, ScrollTrigger, TextPlugin, useGSAP };
