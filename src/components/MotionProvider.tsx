'use client';

import { createContext, useContext, useSyncExternalStore } from 'react';

import { MOTION_STORAGE_KEY, type Motion } from '@/lib/preferences-script';

type MotionContextValue = {
  motion: Motion;
  setMotion: (next: Motion) => void;
};

const MotionContext = createContext<MotionContextValue | null>(null);

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['data-motion'],
  });
  return () => observer.disconnect();
}

/** `data-motion` is set before paint; anything but `reduced` means full. */
function getMotion(): Motion {
  return document.documentElement.dataset.motion === 'reduced'
    ? 'reduced'
    : 'full';
}

function getServerMotion(): Motion {
  return 'full';
}

function setMotion(next: Motion) {
  document.documentElement.dataset.motion = next;
  try {
    localStorage.setItem(MOTION_STORAGE_KEY, next);
  } catch {
    // Storage blocked: the choice still applies for this page view.
  }
}

/**
 * Exposes the motion mode (`full` | `reduced`) read from `<html data-motion>`.
 * Components re-render when it changes, so GSAP animations can rebuild.
 */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  const motion = useSyncExternalStore(subscribe, getMotion, getServerMotion);

  return (
    <MotionContext.Provider value={{ motion, setMotion }}>
      {children}
    </MotionContext.Provider>
  );
}

export function useMotion(): MotionContextValue {
  const value = useContext(MotionContext);
  if (!value) throw new Error('useMotion must be used inside <MotionProvider>');
  return value;
}
