import { describe, expect, it } from 'vitest';
import { buildMessages, edges, nodes, placeNodes } from './graph';

describe('system graph', () => {
  it('connects only nodes that exist, and leaves none isolated', () => {
    const ids = new Set(nodes.map((node) => node.id));

    expect(ids.size).toBe(nodes.length);
    expect(new Set(edges.flat())).toEqual(ids);
  });

  it('keeps every node outside the photo', () => {
    for (const { id, around } of nodes) {
      expect(Math.max(Math.abs(around[0]), Math.abs(around[1])), id).toBeGreaterThan(1.3);
    }
  });

  it('turns the open graph upright, or fits it around the photo', () => {
    expect(placeNodes().get('web')).toEqual([-1.6, 4.2, 0]);
    expect(placeNodes(2).get('web')).toEqual([-3.7, 1.6, 0]);
  });

  it('spreads the messages along every edge', () => {
    const messages = buildMessages(placeNodes(1), 3);

    expect(messages.offset).toHaveLength(edges.length * 3);
    expect(messages.from).toHaveLength(edges.length * 9);
    expect(messages.offset.every((offset) => offset >= 0 && offset < 1)).toBe(true);
    expect([...messages.from.slice(0, 3)]).toEqual([...new Float32Array([-1.85, 0.8, 0])]);
  });
});
