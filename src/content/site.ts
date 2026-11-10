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

export type NavItem = {
  /** Id of the target section; the link points to `#<id>`. */
  id: string;
  label: string;
};

/** Header navigation, in page order. Add an entry when its section lands. */
export const nav: NavItem[] = [{ id: 'about', label: 'About' }];

/** Short UI labels used by interactive controls. */
export const ui = {
  themeToggle: 'dark mode',
  navLabel: 'Sections',
  hero: {
    windowTitle: '~/portfolio — zsh',
    command: 'whoami',
    projectsCta: 'View projects',
    projectsTarget: 'projects',
    cvCta: 'Download CV',
  },
};
