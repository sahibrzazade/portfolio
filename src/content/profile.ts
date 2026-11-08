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
  email: string;
  location: string;
  socials: SocialLink[];
  /** Path under `public/`, e.g. `/cv/cv.pdf`; `null` hides all CV links. */
  cvPath: string | null;
};

export const profile: Profile = {
  name: 'Sahib Rzazade',
  // PLACEHOLDER: final role/title
  title: 'Software Developer',
  // PLACEHOLDER: final tagline
  tagline: 'I build fast, accessible web apps with React, Next.js and Node.js.',
  // PLACEHOLDER: final bio
  bio: [
    'I am a software developer focused on building web applications end to end, from typed React frontends to Node.js APIs backed by PostgreSQL.',
    'I care about clean, tested code, accessible interfaces and shipping small, verifiable increments.',
  ],
  // PLACEHOLDER: real contact email
  email: 'hello@example.com',
  // PLACEHOLDER: real location
  location: 'Baku, Azerbaijan',
  socials: [
    { label: 'GitHub', href: 'https://github.com/sahibrzazade' },
    // PLACEHOLDER: real LinkedIn profile URL
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/example' },
  ],
  // PLACEHOLDER: add the real CV at public/cv/cv.pdf and set this to '/cv/cv.pdf'
  cvPath: null,
};
