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

/** Short UI labels used by interactive controls. */
export const ui = {
  themeToggle: 'dark mode',
};
