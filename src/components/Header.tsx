import { MotionToggle } from '@/components/ui/MotionToggle';
import { ThemeToggle } from '@/components/ui/ThemeToggle';
import { profile } from '@/content/profile';
import { nav, ui } from '@/content/site';

const focusRing =
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring';

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-x-6 px-4 sm:px-6">
        <a
          href="#"
          className={`flex min-h-14 items-center font-mono text-sm font-semibold ${focusRing}`}
        >
          <span aria-hidden="true" className="text-accent">
            ~/
          </span>
          {profile.name}
        </a>

        <nav
          aria-label={ui.navLabel}
          className="order-last -mx-4 w-[calc(100%+2rem)] overflow-x-auto border-t border-border px-1 sm:-mx-6 sm:w-[calc(100%+3rem)] sm:px-3 lg:order-none lg:mx-0 lg:w-auto lg:border-0 lg:px-0"
        >
          <ul className="flex gap-1">
            {nav.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className={`flex min-h-11 items-center rounded px-3 font-mono text-sm text-muted-foreground transition-colors hover:text-foreground ${focusRing}`}
                >
                  {item.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <MotionToggle />
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
