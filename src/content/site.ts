export type SiteMetadata = {
  /** Absolute production URL, used to resolve relative metadata URLs. */
  url: string;
  title: string;
  description: string;
  author: string;
};

export const site: SiteMetadata = {
  // PLACEHOLDER: replace with the final *.vercel.app URL after first deploy
  url: 'https://sahibrzazade-portfolio.vercel.app',
  // PLACEHOLDER: final role/title
  title: 'Sahib Rzazade — Software Developer',
  // PLACEHOLDER: final one-line pitch
  description:
    'Portfolio of Sahib Rzazade: selected projects, experience and skills.',
  author: 'Sahib Rzazade',
};

export type SectionMeta = {
  /** Anchor id; links point to `#<id>`. */
  id: string;
  /** Heading text, also used as the nav label. */
  title: string;
  /** Terminal command shown above the heading, without the `$` prompt. */
  command: string;
};

export const sections = {
  about: { id: 'about', title: 'About', command: 'cat about.md' },
  projects: { id: 'projects', title: 'Projects', command: 'ls projects/' },
  experience: {
    id: 'experience',
    title: 'Experience',
    command: 'cat experience.log',
  },
  skills: { id: 'skills', title: 'Skills', command: 'ls skills/' },
  contact: { id: 'contact', title: 'Contact', command: 'cat contact.txt' },
} satisfies Record<string, SectionMeta>;

/** Target of the skip-to-content link. */
export const MAIN_CONTENT_ID = 'main-content';

/** Header navigation, in page order. Add an entry when its section lands. */
export const nav: SectionMeta[] = [
  sections.about,
  sections.projects,
  sections.experience,
  sections.skills,
  sections.contact,
];

/** Short UI labels used by interactive controls. */
export const ui = {
  skipLink: 'Skip to content',
  themeToggle: 'dark mode',
  motionToggle: 'reduce motion',
  navLabel: 'Sections',
  hero: {
    windowTitle: '~/portfolio — zsh',
    command: 'whoami',
    projectsCta: 'View projects',
    cvCta: 'Download CV',
  },
  projectCard: {
    stackLabel: 'Tech stack',
    /** Accessible name for the `+N` overflow badge. */
    moreTech: (count: number, labels: string[]) =>
      `${count} more: ${labels.join(', ')}`,
    previewCommand: 'open',
    noPreview: 'no preview yet',
    demo: 'Demo',
    code: 'Code',
    newTab: '(opens in a new tab)',
  },
  experience: {
    present: 'Present',
  },
  contact: {
    // PLACEHOLDER: final call to action
    intro:
      'Open to new opportunities and collaborations. The fastest way to reach me is email.',
    emailLabel: 'email',
    locationLabel: 'location',
  },
  footer: {
    builtWith: 'Built with Next.js and Tailwind CSS.',
    backToTop: 'Back to top',
  },
};
