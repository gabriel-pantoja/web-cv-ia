import type { Period, UiText, YearMonth } from '@/content/types';

type DateText = Pick<UiText, 'months' | 'present'>;

function formatMonth(value: YearMonth, { months }: DateText): string {
  const [year, month] = value.split('-');
  return `${months[Number(month) - 1]}/${year}`;
}

export function formatPeriod({ start, end }: Period, text: DateText): string {
  const until = end === null ? text.present : formatMonth(end, text);
  return `${formatMonth(start, text)} – ${until}`;
}

export function formatYears(startYear: number, endYear: number): string {
  return startYear === endYear ? `${startYear}` : `${startYear}–${endYear}`;
}
