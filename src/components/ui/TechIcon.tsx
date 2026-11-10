import type { CSSProperties } from 'react';

import { tech, type TechEntry, type TechId } from '@/content/tech';
import { brandColors } from '@/lib/contrast';

/**
 * A tech logo (Simple Icons) with an accessible name and a hover/focus tooltip,
 * or a text chip when the tech has no logo.
 *
 * Monochrome by default. Inside a `group/card` ancestor, hovering or focusing
 * the card switches to the brand color, but only for themes where it meets
 * 3:1 contrast; elsewhere it brightens to the (monochrome) foreground.
 */
export function TechIcon({ id }: { id: TechId }) {
  const entry: TechEntry = tech[id];

  if (!entry.icon) {
    return (
      <span className="inline-flex h-6 items-center rounded-sm border border-border px-1.5 font-mono text-xs text-muted-foreground">
        {entry.label}
      </span>
    );
  }

  const colors = brandColors(entry.icon.hex);
  // Where the brand color fails contrast, hover falls back to the foreground.
  const style = {
    '--icon-light': colors.light ?? 'var(--color-foreground)',
    '--icon-dark': colors.dark ?? 'var(--color-foreground)',
  } as CSSProperties;

  return (
    <span
      role="img"
      aria-label={entry.label}
      tabIndex={0}
      style={style}
      className="group/icon relative inline-flex size-6 items-center justify-center rounded-sm text-muted-foreground transition-colors group-focus-within/card:text-(--icon-light) group-hover/card:text-(--icon-light) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring dark:group-focus-within/card:text-(--icon-dark) dark:group-hover/card:text-(--icon-dark)"
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="size-5 fill-current"
      >
        <path d={entry.icon.path} />
      </svg>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-full left-1/2 z-10 mb-2 -translate-x-1/2 rounded-sm bg-foreground px-2 py-1 font-mono text-xs whitespace-nowrap text-background opacity-0 transition-opacity group-hover/icon:opacity-100 group-focus-visible/icon:opacity-100"
      >
        {entry.label}
      </span>
    </span>
  );
}
