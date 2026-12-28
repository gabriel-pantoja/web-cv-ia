'use client';

import { useFrame } from '@react-three/fiber';
import { useEffect, useRef } from 'react';
import { MathUtils } from 'three';

export const cameraDistance = 10;

/** Gira de leve com o mouse e afasta a câmera conforme a página rola. */
export function CameraRig() {
  const pointer = useRef({ x: 0, y: 0 });

  useEffect(() => {
    // Ouve a janela: a cena fica atrás do texto e não recebe eventos.
    function onPointerMove(event: PointerEvent) {
      if (event.pointerType !== 'mouse') return;
      pointer.current.x = (event.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = 1 - (event.clientY / window.innerHeight) * 2;
    }
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', onPointerMove);
  }, []);

  useFrame(({ camera }, delta) => {
    const scroll = MathUtils.clamp(window.scrollY / window.innerHeight, 0, 1);
    const step = Math.min(delta, 0.1);
    const { x, y } = pointer.current;

    camera.position.x = MathUtils.damp(camera.position.x, x * 1.2, 3, step);
    camera.position.y = MathUtils.damp(camera.position.y, y * 0.7, 3, step);
    camera.position.z = MathUtils.damp(camera.position.z, cameraDistance + scroll * 6, 4, step);
    camera.lookAt(0, 0, 0);
  });

  return null;
}
