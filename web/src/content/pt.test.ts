import { describe, expect, it } from 'vitest';
import { pt } from './pt';

const positions = pt.jobs.flatMap((job) => job.positions);

describe('pt content', () => {
  it('writes every date as YYYY-MM, with the start before the end', () => {
    const month = /^\d{4}-(0[1-9]|1[0-2])$/;

    for (const { period } of positions) {
      expect(period.start).toMatch(month);
      if (period.end === null) continue;
      expect(period.end).toMatch(month);
      expect(period.start <= period.end).toBe(true);
    }
  });

  it('lists positions from the most recent start to the oldest', () => {
    const starts = positions.map(({ period }) => period.start);

    expect(starts).toEqual([...starts].sort().reverse());
  });

  it('has a single ongoing position, the first one', () => {
    const ongoing = positions.filter(({ period }) => period.end === null);

    expect(ongoing).toEqual([positions[0]]);
  });
});
