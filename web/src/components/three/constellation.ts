import type { Point } from './graph';

export interface ConstellationGroup {
  title: string;
  items: readonly string[];
  technical?: boolean;
}

export interface Label {
  text: string;
  position: Point;
  /** O nome do grupo fica centrado; o item, ao lado da sua estrela. */
  kind: 'hub' | 'left' | 'right';
  technical: boolean;
}

export interface Constellation {
  labels: Label[];
  /** Posições das estrelas: os itens e o centro de cada grupo. */
  stars: Point[];
  /** Pares de pontos, de cada grupo até os seus itens. */
  lines: Point[];
  height: number;
}

// Medidas em pixels: a câmera é ajustada para 1 unidade valer 1 pixel.
const columns = 3;
const columnWidth = 300;
const rowHeight = 30;
const titleHeight = 40;
const rowGap = 36;
const padding = 40;

/**
 * Cada grupo é uma coluna de itens dos dois lados de um eixo, abaixo do nome.
 * Assim os textos não se sobrepõem, e o arco e a profundidade dão o desenho.
 */
export function layoutConstellation(groups: readonly ConstellationGroup[]): Constellation {
  const rows: ConstellationGroup[][] = [];
  for (let i = 0; i < groups.length; i += columns) rows.push(groups.slice(i, i + columns));

  const rowHeights = rows.map(
    (row) =>
      titleHeight + Math.max(...row.map((group) => Math.ceil(group.items.length / 2))) * rowHeight,
  );
  const height =
    rowHeights.reduce((sum, h) => sum + h, 0) + rowGap * (rows.length - 1) + padding * 2;

  const result: Constellation = { labels: [], stars: [], lines: [], height };
  let top = height / 2 - padding;

  rows.forEach((row, r) => {
    row.forEach((group, c) => {
      const x = (c - (row.length - 1) / 2) * columnWidth;
      const hub: Point = [x, top - (c === 1 ? 14 : 0), 0];
      result.stars.push(hub);
      result.labels.push({ text: group.title, position: hub, kind: 'hub', technical: false });

      const lastRow = Math.ceil(group.items.length / 2) - 1;
      group.items.forEach((text, i) => {
        const side = i % 2 === 0 ? -1 : 1;
        const line = Math.floor(i / 2);
        const arc = lastRow > 0 ? Math.sin((line / lastRow) * Math.PI) : 1;
        const star: Point = [
          x + side * (12 + arc * 20),
          hub[1] - titleHeight - line * rowHeight,
          ((i * 37) % 30) - 15,
        ];
        result.stars.push(star);
        result.lines.push(hub, star);
        result.labels.push({
          text,
          position: star,
          kind: side < 0 ? 'left' : 'right',
          technical: group.technical ?? true,
        });
      });
    });
    top -= rowHeights[r]! + rowGap;
  });

  return result;
}
