'use client';

import dynamic from 'next/dynamic';
import { useRef } from 'react';
import { supportsWebGL } from '@/lib/supportsWebGL';
import { useMediaQuery } from '@/lib/useMediaQuery';
import { SceneBoundary } from './SceneBoundary';
import { useIdle } from './useIdle';
import { useSceneActive } from './useSceneActive';

const HeroScene = dynamic(() => import('./HeroScene'), { ssr: false });

export function HeroBackground() {
  const ref = useRef<HTMLDivElement>(null);
  const idle = useIdle();
  const active = useSceneActive(ref);
  const reducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');
  const lite = useMediaQuery('(max-width: 767px), (pointer: coarse)');
  // `idle` só é verdadeiro no navegador, então as consultas já são reais aqui.
  const showScene = idle && !reducedMotion && supportsWebGL();

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden bg-radial-[at_70%_40%] from-accent/15 to-transparent to-70%"
    >
      {showScene && (
        <SceneBoundary>
          <div className="absolute inset-0 opacity-45 md:[mask-image:linear-gradient(to_right,rgb(0_0_0/0.2)_40%,black_62%)] md:opacity-100">
            <HeroScene lite={lite} active={active} />
          </div>
        </SceneBoundary>
      )}
    </div>
  );
}
