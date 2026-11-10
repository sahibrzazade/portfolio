import type { ReactNode } from 'react';

import { SectionHeading } from '@/components/ui/SectionHeading';
import { profile } from '@/content/profile';
import { sections, ui } from '@/content/site';

const link =
  'inline-flex min-h-11 items-center gap-1 [overflow-wrap:anywhere] text-foreground underline decoration-border underline-offset-4 transition-colors hover:text-accent hover:decoration-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring';

/** `https://github.com/user/` → `github.com/user` */
function displayUrl(href: string): string {
  const url = new URL(href);
  return `${url.host.replace(/^www\./, '')}${url.pathname.replace(/\/$/, '')}`;
}

type Row = { key: string; label: string; value: ReactNode };

export function Contact() {
  const section = sections.contact;
  const copy = ui.contact;

  const rows: Row[] = [
    {
      key: 'email',
      label: copy.emailLabel,
      value: (
        <a href={`mailto:${profile.email}`} className={link}>
          {profile.email}
        </a>
      ),
    },
    ...profile.socials.map((social) => ({
      key: social.href,
      label: social.label.toLowerCase(),
      value: (
        <a
          href={social.href}
          target="_blank"
          rel="noopener noreferrer"
          className={link}
        >
          <span className="sr-only">{social.label}: </span>
          {displayUrl(social.href)}
          <span aria-hidden="true">↗</span>
          <span className="sr-only"> {ui.projectCard.newTab}</span>
        </a>
      ),
    })),
    { key: 'location', label: copy.locationLabel, value: profile.location },
  ];

  return (
    <section
      id={section.id}
      aria-labelledby={`${section.id}-title`}
      className="border-t border-border py-16 sm:py-20"
    >
      <SectionHeading section={section} />
      <p className="mb-6 max-w-2xl text-base text-muted-foreground sm:text-lg">
        {copy.intro}
      </p>
      <dl className="max-w-2xl rounded-md border border-border bg-card px-5 py-3 font-mono text-sm sm:px-6">
        {rows.map((row) => (
          <div
            key={row.key}
            className="grid items-center gap-x-4 py-2 sm:min-h-11 sm:grid-cols-[7rem_1fr] sm:py-0"
          >
            <dt className="text-muted-foreground">
              {row.label}
              <span aria-hidden="true" className="text-accent">
                :
              </span>
            </dt>
            <dd className="min-w-0">{row.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
