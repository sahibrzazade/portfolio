/** Year and month, e.g. `2024-01`. */
export type YearMonth = `${number}-${number}`;

export type ExperienceEntry = {
  role: string;
  company: string;
  start: YearMonth;
  /** Omit for the current position ("Present"). */
  end?: YearMonth;
  summary: string;
};

// PLACEHOLDER: replace all entries with real work history
export const experience: ExperienceEntry[] = [
  {
    role: 'Software Developer',
    company: 'Example Company',
    start: '2024-01',
    summary:
      'Build and maintain customer-facing web applications with React, TypeScript and Node.js.',
  },
  {
    role: 'Junior Frontend Developer',
    company: 'Another Example Ltd.',
    start: '2022-06',
    end: '2023-12',
    summary:
      'Implemented responsive UI components and integrated REST APIs in a React codebase.',
  },
];
