import type { TechId } from './tech';

export type SkillGroup = {
  title: string;
  items: TechId[];
};

// PLACEHOLDER: review groups and items
export const skills: SkillGroup[] = [
  { title: 'Languages', items: ['typescript', 'javascript'] },
  {
    title: 'Frontend',
    items: [
      'react',
      'nextjs',
      'reactRouter',
      'tailwindcss',
      'mui',
      'reactQuery',
      'zustand',
    ],
  },
  {
    title: 'Backend & Data',
    items: [
      'nodejs',
      'express',
      'prisma',
      'postgresql',
      'supabase',
      'firebase',
    ],
  },
  {
    title: 'Testing & Tooling',
    items: ['vitest', 'playwright', 'vite', 'git', 'docker'],
  },
];
