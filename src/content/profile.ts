export type SocialLink = {
  label: string;
  href: string;
};

export type Profile = {
  name: string;
  title: string;
  /** Short line under the title in the Hero. */
  tagline: string;
  /** About section paragraphs. */
  bio: string[];
  socials: SocialLink[];
};

export const profile: Profile = {
  name: 'Sahib Rzazade',
  title: 'Software Developer',
  tagline: 'I build fast, accessible web apps with React, Next.js and Node.js.',
  bio: [
    'I am a software developer focused on building web applications end to end, from typed React frontends to Node.js APIs backed by PostgreSQL.',
    'I care about clean, tested code, accessible interfaces and shipping small, verifiable increments.',
  ],
  socials: [
    { label: 'GitHub', href: 'https://github.com/sahibrzazade' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/sahib-rzazade/' },
  ],
};
