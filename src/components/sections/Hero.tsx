import { HeroMotion } from '@/components/ui/HeroMotion';
import { profile } from '@/content/profile';
import { sections, ui } from '@/content/site';

const focusRing =
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring';
const button = `inline-flex min-h-11 items-center rounded px-4 font-mono text-sm font-medium transition-colors ${focusRing}`;

export function Hero() {
  const { hero } = ui;

  return (
    <section aria-labelledby="hero-title" className="py-12 sm:py-20">
      <div className="overflow-hidden rounded-md border border-border bg-card">
        <div className="flex items-center gap-3 border-b border-border px-4 py-2">
          <span aria-hidden="true" className="flex gap-1.5">
            {[0, 1, 2].map((dot) => (
              <span key={dot} className="size-2.5 rounded-full bg-muted" />
            ))}
          </span>
          <span className="font-mono text-xs text-muted-foreground">
            {hero.windowTitle}
          </span>
        </div>

        <HeroMotion>
          <div className="space-y-5 p-6 sm:p-10">
            <p className="font-mono text-sm text-muted-foreground">
              <span aria-hidden="true" className="text-accent">
                ${' '}
              </span>
              <span data-hero-command>{hero.command}</span>
              <span
                data-hero-cursor
                aria-hidden="true"
                className="ml-0.5 hidden h-4 w-2 translate-y-0.5 bg-accent"
              />
            </p>

            <div data-hero-reveal className="space-y-2">
              <h1
                id="hero-title"
                className="text-4xl font-semibold tracking-tight sm:text-6xl"
              >
                {profile.name}
              </h1>
              <p className="font-mono text-lg text-accent sm:text-xl">
                {profile.title}
              </p>
            </div>

            <p
              data-hero-reveal
              className="max-w-2xl text-base text-muted-foreground sm:text-lg"
            >
              {profile.tagline}
            </p>

            <div data-hero-reveal className="flex flex-wrap gap-3 pt-2">
              <a
                href={`#${sections.projects.id}`}
                className={`${button} bg-accent text-accent-foreground hover:opacity-90`}
              >
                {hero.projectsCta}
              </a>
              {profile.cvPath !== null && (
                <a
                  href={profile.cvPath}
                  download
                  className={`${button} border border-border hover:border-accent`}
                >
                  {hero.cvCta}
                </a>
              )}
            </div>
          </div>
        </HeroMotion>
      </div>
    </section>
  );
}
