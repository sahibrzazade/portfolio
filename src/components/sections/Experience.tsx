import { SectionHeading } from '@/components/ui/SectionHeading';
import { experience } from '@/content/experience';
import { sections, ui } from '@/content/site';
import { formatDateRange } from '@/lib/format-date';

/** Work history as a vertical timeline. Content is kept newest first. */
export function Experience() {
  const section = sections.experience;

  return (
    <section
      id={section.id}
      aria-labelledby={`${section.id}-title`}
      className="border-t border-border py-16 sm:py-20"
    >
      <SectionHeading section={section} />
      <ol className="space-y-10 border-l border-border">
        {experience.map((entry) => (
          <li
            key={`${entry.company}-${entry.start}`}
            className="relative pl-6 sm:pl-8"
          >
            <span
              aria-hidden="true"
              className="absolute top-1.5 -left-[5px] size-2.5 rounded-full border-2 border-accent bg-background"
            />
            <p className="font-mono text-xs text-muted-foreground">
              {formatDateRange(entry.start, entry.end, ui.experience.present)}
            </p>
            <h3 className="mt-1 text-lg font-semibold">{entry.role}</h3>
            <p className="font-mono text-sm text-accent">{entry.company}</p>
            <p className="mt-2 max-w-2xl text-sm text-muted-foreground sm:text-base">
              {entry.summary}
            </p>
          </li>
        ))}
      </ol>
    </section>
  );
}
