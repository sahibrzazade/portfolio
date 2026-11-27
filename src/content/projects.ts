import type { TechId } from './tech';

export type Project = {
  slug: string;
  title: string;
  description: string;
  stack: TechId[];
  links: { demo?: string; repo?: string };
  /** Path under `public/`, e.g. `/screenshots/e-commerce-app.png`. */
  image?: string;
};

export const projects: Project[] = [
  {
    slug: 'cartly',
    title: 'Cartly',
    description:
      'A responsive e-commerce app with product browsing, cart, wishlist and checkout, backed by Firebase.',
    stack: [
      'react',
      'typescript',
      'tailwindcss',
      'mui',
      'firebase',
      'reactQuery',
      'zod',
    ],
    links: {
      demo: 'https://e-commerce-cartly.vercel.app/',
      repo: 'https://github.com/sahibrzazade/e-commerce-app',
    },
    image: '/screenshots/e-commerce-app.png',
  },
  {
    slug: 'screenlog',
    title: 'Screenlog',
    description:
      'A watch-logging app for logging and rating movies and TV shows, with full season-level support for series.',
    stack: [
      'nextjs',
      'typescript',
      'supabase',
      'tailwindcss',
      'zod',
      'playwright',
    ],
    links: {
      demo: 'https://screenlog-app.vercel.app/',
      repo: 'https://github.com/sahibrzazade/screenlog-app',
    },
    image: '/screenshots/screenlog-app.png',
  },
  {
    slug: 'task-management-api',
    title: 'Task Management API',
    description:
      'A REST API for task management with JWT auth, a PostgreSQL database via Prisma, and Swagger docs.',
    stack: [
      'nodejs',
      'express',
      'typescript',
      'prisma',
      'postgresql',
      'jwt',
      'swagger',
      'vitest',
    ],
    links: { repo: 'https://github.com/sahibrzazade/task-management-backend' },
  },
  {
    slug: 'pomodoro-tracker',
    title: 'Pomodoro Tracker',
    description:
      'A client-only Pomodoro timer with session history and stats. No backend, no account: everything lives in the browser.',
    stack: [
      'react',
      'typescript',
      'tailwindcss',
      'zustand',
      'recharts',
      'vitest',
    ],
    links: {
      demo: 'https://pomodoro-tracker-vert.vercel.app',
      repo: 'https://github.com/sahibrzazade/pomodoro-tracker',
    },
    image: '/screenshots/pomodoro-app.png',
  },
];
