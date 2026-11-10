import { ProjectCard } from '@/components/ui/ProjectCard';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { projects } from '@/content/projects';
import { sections } from '@/content/site';

/** Reveals itself: the heading fades in, then the cards stagger in. */
export function Projects() {
  const section = sections.projects;

  return (
    <section
      id={section.id}
      aria-labelledby={`${section.id}-title`}
      className="border-t border-border py-16 sm:py-20"
    >
      <Reveal>
        <SectionHeading section={section} />
      </Reveal>
      <Reveal stagger>
        <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <li key={project.slug} data-reveal-item className="flex">
              <ProjectCard project={project} />
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}
