import type { SimpleIcon } from 'simple-icons';
import {
  siDocker,
  siExpress,
  siFirebase,
  siGit,
  siJavascript,
  siJsonwebtokens,
  siMui,
  siNextdotjs,
  siNodedotjs,
  siPostgresql,
  siPrisma,
  siReact,
  siReactquery,
  siReactrouter,
  siSupabase,
  siSwagger,
  siTailwindcss,
  siTypescript,
  siVite,
  siVitest,
  siZod,
} from 'simple-icons';

export type TechEntry = {
  label: string;
  /** Omit when Simple Icons has no logo; the UI falls back to a text chip. */
  icon?: SimpleIcon;
};

/** Single tech registry shared by Projects and Skills. */
export const tech = {
  // Languages
  typescript: { label: 'TypeScript', icon: siTypescript },
  javascript: { label: 'JavaScript', icon: siJavascript },

  // Frontend
  react: { label: 'React', icon: siReact },
  nextjs: { label: 'Next.js', icon: siNextdotjs },
  reactRouter: { label: 'React Router', icon: siReactrouter },
  tailwindcss: { label: 'Tailwind CSS', icon: siTailwindcss },
  mui: { label: 'MUI', icon: siMui },
  reactQuery: { label: 'TanStack Query', icon: siReactquery },
  zustand: { label: 'Zustand' },
  recharts: { label: 'Recharts' },

  // Backend & data
  nodejs: { label: 'Node.js', icon: siNodedotjs },
  express: { label: 'Express', icon: siExpress },
  prisma: { label: 'Prisma', icon: siPrisma },
  postgresql: { label: 'PostgreSQL', icon: siPostgresql },
  supabase: { label: 'Supabase', icon: siSupabase },
  firebase: { label: 'Firebase', icon: siFirebase },
  jwt: { label: 'JWT', icon: siJsonwebtokens },
  swagger: { label: 'Swagger', icon: siSwagger },
  zod: { label: 'Zod', icon: siZod },

  // Testing & tooling
  vitest: { label: 'Vitest', icon: siVitest },
  playwright: { label: 'Playwright' },
  vite: { label: 'Vite', icon: siVite },
  git: { label: 'Git', icon: siGit },
  docker: { label: 'Docker', icon: siDocker },
} as const satisfies Record<string, TechEntry>;

export type TechId = keyof typeof tech;
