import { SectionHeading } from '@/components/ui/SectionHeading';
import { profile } from '@/content/profile';
import { sections } from '@/content/site';

export function About() {
  const section = sections.about;

  return (
    <section
      id={section.id}
      aria-labelledby={`${section.id}-title`}
      className="border-t border-border py-16 sm:py-20"
    >
      <SectionHeading section={section} />
      <div className="max-w-2xl space-y-4 text-base text-muted-foreground sm:text-lg">
        {profile.bio.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
    </section>
  );
}
