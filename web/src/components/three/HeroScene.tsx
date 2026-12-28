'use client';

import { Canvas } from '@react-three/fiber';
import { CameraRig, cameraDistance } from './CameraRig';
import { SystemGraph } from './SystemGraph';

interface HeroSceneProps {
  /** Celular: menos partículas e menor resolução. */
  lite: boolean;
  /** Fora da tela ou com a aba oculta, nada é desenhado. */
  active: boolean;
}

export default function HeroScene({ lite, active }: HeroSceneProps) {
  return (
    <Canvas
      frameloop={active ? 'always' : 'never'}
      dpr={lite ? [1, 1.5] : [1, 2]}
      camera={{ position: [0, 0, cameraDistance], fov: 45 }}
      gl={{ antialias: !lite, powerPreference: lite ? 'low-power' : 'high-performance' }}
      // Sem os eventos de ponteiro do R3F: a cena é só decoração.
      style={{ pointerEvents: 'none' }}
      flat
    >
      <CameraRig />
      <SystemGraph lite={lite} />
    </Canvas>
  );
}
