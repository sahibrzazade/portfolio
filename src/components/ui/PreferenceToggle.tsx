import type { ReactNode } from 'react';

/**
 * A pressed/unpressed preference button. Below `sm` it is a 44×44 icon button
 * (the label stays as screen-reader text and the pressed state is shown with
 * the accent color); from `sm` up it reads `[x] label` in the terminal style.
 */
export function PreferenceToggle({
  label,
  pressed,
  onToggle,
  icon,
}: {
  label: string;
  pressed: boolean;
  onToggle: () => void;
  /** Decorative 20×20 SVG shown below `sm`. */
  icon: ReactNode;
}) {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      onClick={onToggle}
      className="inline-flex min-h-11 min-w-11 items-center justify-center gap-2 rounded border border-border font-mono text-sm text-muted-foreground transition-colors hover:border-accent hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring max-sm:aria-pressed:border-accent max-sm:aria-pressed:text-accent sm:px-3"
    >
      <span aria-hidden="true" className="inline-flex sm:hidden">
        {icon}
      </span>
      <span aria-hidden="true" className="max-sm:hidden">
        [{pressed ? 'x' : ' '}]
      </span>
      <span className="max-sm:sr-only">{label}</span>
    </button>
  );
}

const iconProps = {
  viewBox: '0 0 24 24',
  className: 'size-5',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
} as const;

export function MoonIcon() {
  return (
    <svg {...iconProps}>
      <path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5Z" />
    </svg>
  );
}

/**
 * Pause bars: the familiar "stop the animation" control. The icon stays the
 * same in both states; `aria-pressed` styling shows when motion is reduced.
 */
export function PauseIcon() {
  return (
    <svg {...iconProps}>
      <rect x="6" y="5" width="4" height="14" rx="1" />
      <rect x="14" y="5" width="4" height="14" rx="1" />
    </svg>
  );
}
