'use client';

import { useFrame, useThree } from '@react-three/fiber';
import { useRef } from 'react';
import { AdditiveBlending, Color, type ShaderMaterial } from 'three';
import type { Messages } from './graph';

const vertexShader = /* glsl */ `
  attribute vec3 aTo;
  attribute float aOffset;
  attribute float aSpeed;
  uniform float uTime;
  uniform float uSize;

  void main() {
    vec3 current = mix(position, aTo, fract(aOffset + uTime * aSpeed));
    vec4 view = modelViewMatrix * vec4(current, 1.0);
    gl_Position = projectionMatrix * view;
    gl_PointSize = uSize * (10.0 / -view.z);
  }
`;

const fragmentShader = /* glsl */ `
  uniform vec3 uColor;
  uniform float uOpacity;

  void main() {
    float glow = smoothstep(0.5, 0.0, length(gl_PointCoord - 0.5));
    gl_FragColor = vec4(uColor, glow * glow * uOpacity);
    #include <colorspace_fragment>
  }
`;

interface GlowPointsProps {
  points: Messages;
  color: string;
  /** Diâmetro em pixels CSS. */
  size: number;
  opacity: number;
}

/** Pontos de luz que vão de `from` a `to`; com os dois iguais, ficam parados. */
export function GlowPoints({ points, color, size, opacity }: GlowPointsProps) {
  const material = useRef<ShaderMaterial>(null);
  const pixelRatio = useThree((state) => state.viewport.dpr);

  useFrame((_, delta) => {
    // O limite evita um salto quando a cena volta de uma pausa.
    material.current!.uniforms.uTime!.value += Math.min(delta, 0.1);
  });

  return (
    <points>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[points.from, 3]} />
        <bufferAttribute attach="attributes-aTo" args={[points.to, 3]} />
        <bufferAttribute attach="attributes-aOffset" args={[points.offset, 1]} />
        <bufferAttribute attach="attributes-aSpeed" args={[points.speed, 1]} />
      </bufferGeometry>
      <shaderMaterial
        ref={material}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={{
          uTime: { value: 0 },
          uSize: { value: size * pixelRatio },
          uColor: { value: new Color(color) },
          uOpacity: { value: opacity },
        }}
        transparent
        depthWrite={false}
        blending={AdditiveBlending}
      />
    </points>
  );
}
