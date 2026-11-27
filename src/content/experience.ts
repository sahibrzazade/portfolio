/** Year and month, e.g. `2024-01`. */
export type YearMonth = `${number}-${number}`;

export type ExperienceEntry = {
  role: string;
  company: string;
  start: YearMonth;
  /** Omit for the current position ("Present"). */
  end?: YearMonth;
};

export const experience: ExperienceEntry[] = [
  {
    role: 'Frontend Developer',
    company: 'SetClapp LLC',
    start: '2025-01',
    end: '2025-05',
  },
  {
    role: 'Frontend Developer',
    company: 'Simic App',
    start: '2024-01',
    end: '2024-11',
  },
];
