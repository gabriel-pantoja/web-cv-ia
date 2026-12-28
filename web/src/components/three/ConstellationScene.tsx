'use client';

import { Canvas, useFrame } from '@react-three/fiber';
import { useEffect, useMemo, useRef, type RefObject } from 'react';
import { MathUtils, Vector3, type Group } from 'three';
import { colors } from './colors';
import type { Constellation } from './constellation';
import { GlowPoints } from './GlowPoints';
import { stillPoints } from './graph';

const fov = 35;

interface SceneProps {
  constellation: Constellation;
  /** Os textos são HTML por cima do canvas, para ficarem nítidos. */
  labels: RefObject<(HTMLElement | null)[]>;
  active: boolean;
}

export default function ConstellationScene({ constellation, labels, active }: SceneProps) {
  // Distância em que 1 unidade da cena mede 1 pixel.
  const distance = constellation.height / 2 / Math.tan(MathUtils.degToRad(fov / 2));

  return (
    <Canvas
      frameloop={active ? 'always' : 'never'}
      camera={{ position: [0, 0, distance], fov, near: 1, far: distance * 3 }}
      style={{ pointerEvents: 'none' }}
      flat
    >
      <Stars constellation={constellation} labels={labels} distance={distance} />
    </Canvas>
  );
}

function Stars({
  constellation,
  labels,
  distance,
}: Omit<SceneProps, 'active'> & { distance: number }) {
  const group = useRef<Group>(null);
  const pointer = useRef({ x: 0, y: 0 });
  const time = useRef(0);
  const projected = useMemo(() => new Vector3(), []);
  const { stars, lines } = useMemo(
    () => ({
      stars: stillPoints(constellation.stars),
      lines: new Float32Array(constellation.lines.flat()),
    }),
    [constellation],
  );

  useEffect(() => {
    function onPointerMove(event: PointerEvent) {
      pointer.current.x = (event.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = 1 - (event.clientY / window.innerHeight) * 2;
    }
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', onPointerMove);
  }, []);

  useFrame(({ camera, size }, delta) => {
    const step = Math.min(delta, 0.1);
    time.current += step;
    const { rotation } = group.current!;
    // Balanço leve: os textos precisam continuar legíveis.
    const sway = Math.sin(time.current * 0.25) * 0.07 + pointer.current.x * 0.12;
    rotation.y = MathUtils.damp(rotation.y, sway, 2, step);
    rotation.x = MathUtils.damp(rotation.x, -pointer.current.y * 0.07, 2, step);
    group.current!.updateMatrixWorld();

    constellation.labels.forEach((label, i) => {
      const element = labels.current[i];
      if (!element) return;
      projected.set(...label.position);
      projected.applyMatrix4(group.current!.matrixWorld).project(camera);
      const x = (projected.x * size.width) / 2;
      const y = (-projected.y * size.height) / 2;
      element.style.transform = `translate(${x}px, ${y}px)`;
    });
  });

  return (
    <group ref={group}>
      <lineSegments>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[lines, 3]} />
        </bufferGeometry>
        <lineBasicMaterial color={colors.accent} transparent opacity={0.35} />
      </lineSegments>
      {/* O tamanho compensa a distância da câmera no shader. */}
      <GlowPoints points={stars} color={colors.primary} size={1.4 * distance} opacity={1} />
    </group>
  );
}
