import { SectionHeading } from '@/components/ui/SectionHeading';
import { TechIcon } from '@/components/ui/TechIcon';
import { sections } from '@/content/site';
import { skills } from '@/content/skills';

export function Skills() {
  const section = sections.skills;

  return (
    <section
      id={section.id}
      aria-labelledby={`${section.id}-title`}
      className="border-t border-border py-16 sm:py-20"
    >
      <SectionHeading section={section} />
      <div className="grid gap-6 sm:grid-cols-2">
        {skills.map((group) => {
          const headingId = `skills-${group.title.toLowerCase().replace(/\W+/g, '-')}`;
          return (
            <div
              key={group.title}
              className="group/card rounded-md border border-border bg-card p-5 transition-colors hover:border-accent"
            >
              <h3
                id={headingId}
                className="mb-4 font-mono text-sm font-semibold text-foreground"
              >
                <span aria-hidden="true" className="text-accent">
                  ./
                </span>
                {group.title}
              </h3>
              <ul
                aria-labelledby={headingId}
                className="flex flex-wrap gap-x-5 gap-y-3"
              >
                {group.items.map((id) => (
                  <li key={id}>
                    <TechIcon id={id} withLabel />
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </section>
  );
}
