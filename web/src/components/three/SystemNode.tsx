'use client';

import {
  BoxGeometry,
  CylinderGeometry,
  IcosahedronGeometry,
  OctahedronGeometry,
  TorusGeometry,
} from 'three';
import { EdgesGeometry, type BufferGeometry } from 'three';
import { colors } from './colors';
import type { NodeKind, Point } from './graph';

function shape(solid: BufferGeometry) {
  return { solid, outline: new EdgesGeometry(solid) };
}

// Criadas uma vez e compartilhadas entre os nós do mesmo tipo.
const shapes: Record<NodeKind, ReturnType<typeof shape>> = {
  api: shape(new OctahedronGeometry(0.55)),
  queue: shape(new TorusGeometry(0.42, 0.16, 6, 12)),
  database: shape(new CylinderGeometry(0.42, 0.42, 0.7, 14)),
  cloud: shape(new IcosahedronGeometry(0.6)),
  app: shape(new BoxGeometry(0.5, 0.85, 0.12)),
};

export function SystemNode({ kind, position }: { kind: NodeKind; position: Point }) {
  const { solid, outline } = shapes[kind];

  return (
    <group position={position} rotation={[0.35, 0.5, 0]}>
      <mesh geometry={solid}>
        <meshBasicMaterial color={colors.surface} transparent opacity={0.85} />
      </mesh>
      <lineSegments geometry={outline}>
        <lineBasicMaterial color={colors.primary} transparent opacity={0.8} />
      </lineSegments>
    </group>
  );
}
