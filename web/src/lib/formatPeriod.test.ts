import { describe, expect, it } from 'vitest';
import { pt } from '@/content/pt';
import { formatPeriod, formatYears } from './formatPeriod';

describe('formatPeriod', () => {
  it('writes both months', () => {
    expect(formatPeriod({ start: '2024-02', end: '2026-06' }, pt.ui)).toBe('Fev/2024 – Jun/2026');
  });

  it('marks an ongoing period', () => {
    expect(formatPeriod({ start: '2026-07', end: null }, pt.ui)).toBe('Jul/2026 – atual');
  });
});

describe('formatYears', () => {
  it('shows a single year once', () => {
    expect(formatYears(2026, 2026)).toBe('2026');
  });

  it('shows a range', () => {
    expect(formatYears(2022, 2023)).toBe('2022–2023');
  });
});
