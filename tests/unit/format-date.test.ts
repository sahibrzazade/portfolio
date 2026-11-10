import { describe, expect, it } from 'vitest';

import type { YearMonth } from '@/content/experience';
import { formatDateRange, formatYearMonth } from '@/lib/format-date';

describe('formatYearMonth', () => {
  it('formats the first and last month of the year', () => {
    expect(formatYearMonth('2024-01')).toBe('Jan 2024');
    expect(formatYearMonth('2023-12')).toBe('Dec 2023');
  });

  it.each(['2024-00', '2024-13', '2024-1', '24-01'] as YearMonth[])(
    'rejects %s',
    (value) => {
      expect(() => formatYearMonth(value)).toThrow();
    },
  );
});

describe('formatDateRange', () => {
  it('joins start and end with an en dash', () => {
    expect(formatDateRange('2022-06', '2023-12', 'Present')).toBe(
      'Jun 2022 – Dec 2023',
    );
  });

  it('uses the present label when there is no end', () => {
    expect(formatDateRange('2024-01', undefined, 'Present')).toBe(
      'Jan 2024 – Present',
    );
  });
});
