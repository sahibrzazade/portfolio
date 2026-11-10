import type { YearMonth } from '@/content/experience';

const MONTHS = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
];

/** `2024-01` → `Jan 2024`. Locale-independent so build output is stable. */
export function formatYearMonth(value: YearMonth): string {
  const match = /^(\d{4})-(\d{2})$/.exec(value);
  const month = match ? Number(match[2]) : NaN;
  if (!match || month < 1 || month > 12) {
    throw new Error(`Invalid year-month: ${value}`);
  }
  return `${MONTHS[month - 1]} ${match[1]}`;
}

/** `Jan 2024 – Dec 2025`, or `Jan 2024 – <presentLabel>` when `end` is omitted. */
export function formatDateRange(
  start: YearMonth,
  end: YearMonth | undefined,
  presentLabel: string,
): string {
  const to = end === undefined ? presentLabel : formatYearMonth(end);
  return `${formatYearMonth(start)} – ${to}`;
}
