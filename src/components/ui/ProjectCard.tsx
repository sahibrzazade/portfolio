import Image from 'next/image';

import { TechIcon } from '@/components/ui/TechIcon';
import type { Project } from '@/content/projects';
import { ui } from '@/content/site';
import { tech } from '@/content/tech';

/** Stack icons shown before the rest collapse into `+N`. */
export const MAX_VISIBLE_TECH = 5;

const focusRing =
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring';

export function ProjectCard({ project }: { project: Project }) {
  const copy = ui.projectCard;
  const visible = project.stack.slice(0, MAX_VISIBLE_TECH);
  const hidden = project.stack.slice(MAX_VISIBLE_TECH);
  const links = [
    { href: project.links.demo, label: copy.demo },
    { href: project.links.repo, label: copy.code },
  ].filter((link): link is { href: string; label: string } => !!link.href);

  return (
    <article className="group/card flex w-full flex-col rounded-md border border-border bg-card transition-[border-color,translate] focus-within:border-accent hover:border-accent motion-safe:hover:-translate-y-0.5">
      <div className="relative aspect-[16/10] overflow-hidden rounded-t-md border-b border-border bg-muted">
        {project.image ? (
          <Image
            src={project.image}
            alt=""
            fill
            sizes="(min-width: 1024px) 320px, (min-width: 768px) 50vw, 100vw"
            className="object-cover"
          />
        ) : (
          <div
            aria-hidden="true"
            className="flex h-full flex-col justify-center gap-1 px-5 font-mono text-xs text-muted-foreground"
          >
            <p>
              <span className="text-accent">$ </span>
              {copy.previewCommand} ./{project.slug}
            </p>
            <p>{copy.noPreview}</p>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-3 p-5">
        <div className="space-y-1">
          <p className="font-mono text-xs text-muted-foreground">
            ~/projects/{project.slug}
          </p>
          <h3 className="text-lg font-semibold">{project.title}</h3>
          <p className="line-clamp-2 text-sm text-muted-foreground">
            {project.description}
          </p>
        </div>

        <ul
          aria-label={copy.stackLabel}
          className="mt-auto flex flex-wrap items-center gap-2 pt-2"
        >
          {visible.map((id) => (
            <li key={id}>
              <TechIcon id={id} />
            </li>
          ))}
          {hidden.length > 0 && (
            <li>
              <span
                role="img"
                aria-label={copy.moreTech(
                  hidden.length,
                  hidden.map((id) => tech[id].label),
                )}
                title={hidden.map((id) => tech[id].label).join(', ')}
                className="inline-flex h-6 items-center font-mono text-xs text-muted-foreground"
              >
                +{hidden.length}
              </span>
            </li>
          )}
        </ul>

        <div className="flex gap-2">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex min-h-11 items-center gap-1 rounded border border-border px-3 font-mono text-sm transition-colors hover:border-accent hover:text-accent ${focusRing}`}
            >
              <span className="sr-only">{project.title} </span>
              {link.label}
              <span aria-hidden="true">↗</span>
              <span className="sr-only"> {copy.newTab}</span>
            </a>
          ))}
        </div>
      </div>
    </article>
  );
}
