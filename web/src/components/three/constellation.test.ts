import { describe, expect, it } from 'vitest';
import { pt } from '@/content/pt';
import { layoutConstellation } from './constellation';

describe('layoutConstellation', () => {
  const { labels, stars, lines, height } = layoutConstellation(pt.skillGroups);
  const items = pt.skillGroups.flatMap((group) => group.items);

  it('gives every group and item one label and one star', () => {
    expect(labels.map((label) => label.text).sort()).toEqual(
      [...pt.skillGroups.map((group) => group.title), ...items].sort(),
    );
    expect(stars).toHaveLength(labels.length);
    expect(lines).toHaveLength(items.length * 2);
  });

  it('keeps every star inside the area', () => {
    for (const [x, y] of stars) {
      expect(Math.abs(x)).toBeLessThan(480);
      expect(Math.abs(y)).toBeLessThan(height / 2);
    }
  });

  it('never puts two labels of the same side on top of each other', () => {
    for (const a of labels) {
      for (const b of labels) {
        if (a === b || a.kind !== b.kind) continue;
        const near =
          Math.abs(a.position[0] - b.position[0]) < 100 &&
          Math.abs(a.position[1] - b.position[1]) < 20;
        expect(near, `${a.text} / ${b.text}`).toBe(false);
      }
    }
  });
});
