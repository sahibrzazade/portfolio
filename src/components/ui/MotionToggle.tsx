'use client';

import { useMotion } from '@/components/MotionProvider';
import { PauseIcon, PreferenceToggle } from '@/components/ui/PreferenceToggle';
import { ui } from '@/content/site';

export function MotionToggle() {
  const { motion, setMotion } = useMotion();
  const isReduced = motion === 'reduced';

  return (
    <PreferenceToggle
      label={ui.motionToggle}
      pressed={isReduced}
      onToggle={() => setMotion(isReduced ? 'full' : 'reduced')}
      icon={<PauseIcon />}
    />
  );
}
