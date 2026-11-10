import { profile } from '@/content/profile';
import { ui } from '@/content/site';

export function Footer() {
  // Static export: the year is fixed at build time.
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-5xl flex-col gap-2 px-4 py-6 font-mono text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <p>
          © {year} {profile.name}. {ui.footer.builtWith}
        </p>
        <a
          href="#"
          className="inline-flex min-h-11 items-center gap-1 self-start transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:self-auto"
        >
          {ui.footer.backToTop}
          <span aria-hidden="true">↑</span>
        </a>
      </div>
    </footer>
  );
}
