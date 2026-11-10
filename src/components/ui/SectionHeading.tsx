import type { SectionMeta } from '@/content/site';

/** Terminal-style section heading: `$ <command>` above the `<h2>`. */
export function SectionHeading({ section }: { section: SectionMeta }) {
  return (
    <div className="mb-8 space-y-2">
      <p className="font-mono text-sm text-muted-foreground">
        <span aria-hidden="true" className="text-accent">
          ${' '}
        </span>
        {section.command}
      </p>
      <h2
        id={`${section.id}-title`}
        className="text-2xl font-semibold tracking-tight sm:text-3xl"
      >
        {section.title}
      </h2>
    </div>
  );
}
