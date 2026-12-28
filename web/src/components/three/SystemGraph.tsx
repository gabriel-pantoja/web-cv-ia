'use client';

import { useThree } from '@react-three/fiber';
import { useMemo } from 'react';
import { colors } from './colors';
import { GlowPoints } from './GlowPoints';
import { buildMessages, edges, nodes, placeNodes, stillPoints } from './graph';
import { SystemNode } from './SystemNode';

/**
 * Posição da foto em pixels, como em sections/Hero.tsx: coluna de 1024 px,
 * margem de 32 px e foto de 288 px à direita, a partir de 768 px de largura.
 */
function photoBox(width: number) {
  const half = 144;
  return { half, centerX: Math.min(width, 1024) / 2 - 32 - half };
}

export function SystemGraph({ lite }: { lite: boolean }) {
  const viewport = useThree((state) => state.viewport);
  const width = useThree((state) => state.size.width);
  const narrow = width < 768;
  const unitsPerPixel = viewport.width / width;
  const photo = photoBox(width);
  const halfPhoto = narrow ? undefined : photo.half * unitsPerPixel;

  const { positions, lines, halos, messages } = useMemo(() => {
    const positions = placeNodes(halfPhoto);
    return {
      positions,
      lines: new Float32Array(edges.flatMap((edge) => edge.flatMap((id) => positions.get(id)!))),
      halos: stillPoints([...positions.values()]),
      messages: buildMessages(positions, lite ? 1 : 3),
    };
  }, [halfPhoto, lite]);

  const scale = narrow ? Math.min(1, viewport.width / 6.5) : 1;
  const x = narrow ? 0 : photo.centerX * unitsPerPixel;

  return (
    <group position={[x, 0, 0]} scale={scale}>
      {/* A chave recria a geometria quando o layout muda. */}
      <group key={`${halfPhoto}-${lite}`}>
        <lineSegments>
          <bufferGeometry>
            <bufferAttribute attach="attributes-position" args={[lines, 3]} />
          </bufferGeometry>
          <lineBasicMaterial color={colors.accent} transparent opacity={0.45} />
        </lineSegments>
        <GlowPoints points={halos} color={colors.accent} size={110} opacity={0.35} />
        <GlowPoints points={messages} color={colors.primary} size={14} opacity={1} />
      </group>
      {nodes.map(({ id, kind }) => (
        <SystemNode key={id} kind={kind} position={positions.get(id)!} />
      ))}
    </group>
  );
}
