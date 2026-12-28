export type NodeKind = 'api' | 'queue' | 'database' | 'cloud' | 'app';

export type Point = [x: number, y: number, z: number];

export interface GraphNode {
  id: string;
  kind: NodeKind;
  /** Grafo aberto, usado no celular (girado para ficar em pé). */
  spread: Point;
  /**
   * Contorno da foto, em telas largas. A unidade é meia foto: a foto vai de
   * -1 a 1, e um nó dentro desse quadrado ficaria escondido.
   */
  around: Point;
}

/** Um sistema distribuído: apps chamam a API, que usa fila, bancos e nuvem. */
export const nodes: readonly GraphNode[] = [
  { id: 'web', kind: 'app', spread: [-4.2, 1.6, 0], around: [-1.85, 0.8, 0] },
  { id: 'mobile', kind: 'app', spread: [-4, -1.5, 0.6], around: [-1.8, -0.9, 0.2] },
  { id: 'gateway', kind: 'api', spread: [-1.6, 0.2, 0.8], around: [-1.4, -0.05, 0.3] },
  { id: 'queue', kind: 'queue', spread: [0.8, 1.7, -0.6], around: [-0.5, 1.4, -0.2] },
  { id: 'service', kind: 'api', spread: [1.2, -0.5, 0], around: [-0.45, -1.4, 0] },
  { id: 'primary', kind: 'database', spread: [3.8, 0.7, -0.4], around: [1.5, -0.35, -0.2] },
  { id: 'replica', kind: 'database', spread: [3, -2.1, 0.5], around: [0.85, -1.45, 0.2] },
  { id: 'cloud', kind: 'cloud', spread: [3.4, 2.7, -1.2], around: [1.15, 1.35, -0.4] },
];

export const edges: readonly (readonly [from: string, to: string])[] = [
  ['web', 'gateway'],
  ['mobile', 'gateway'],
  ['gateway', 'queue'],
  ['gateway', 'service'],
  ['queue', 'service'],
  ['service', 'primary'],
  ['service', 'replica'],
  ['primary', 'replica'],
  ['queue', 'cloud'],
  ['cloud', 'primary'],
];

/** `halfPhoto` é meia foto em unidades da cena; sem ele, o grafo abre em pé. */
export function placeNodes(halfPhoto?: number): Map<string, Point> {
  return new Map(
    nodes.map(({ id, spread: [x, y, z], around: [ax, ay, az] }) => [
      id,
      halfPhoto === undefined ? [-y, -x, z] : [ax * halfPhoto, ay * halfPhoto, az],
    ]),
  );
}

/** Pontos parados: o mesmo lugar como origem e destino. */
export function stillPoints(positions: readonly Point[]): Messages {
  const flat = new Float32Array(positions.flat());
  const zero = new Float32Array(positions.length);
  return { from: flat, to: flat, offset: zero, speed: zero };
}

export interface Messages {
  from: Float32Array;
  to: Float32Array;
  /** Ponto de partida de cada mensagem no caminho, de 0 a 1. */
  offset: Float32Array;
  speed: Float32Array;
}

export function buildMessages(positions: Map<string, Point>, perEdge: number): Messages {
  const count = edges.length * perEdge;
  const messages: Messages = {
    from: new Float32Array(count * 3),
    to: new Float32Array(count * 3),
    offset: new Float32Array(count),
    speed: new Float32Array(count),
  };

  edges.forEach(([from, to], edge) => {
    for (let n = 0; n < perEdge; n++) {
      const i = edge * perEdge + n;
      messages.from.set(positions.get(from)!, i * 3);
      messages.to.set(positions.get(to)!, i * 3);
      // Defasagem fixa: a cena é igual a cada visita, sem sorteio.
      messages.offset[i] = (n / perEdge + edge * 0.37) % 1;
      messages.speed[i] = 0.12 + (edge % 3) * 0.04;
    }
  });

  return messages;
}
