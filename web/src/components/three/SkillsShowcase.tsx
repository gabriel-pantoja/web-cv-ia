'use client';

import { inView } from 'motion';
import dynamic from 'next/dynamic';
import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { supportsWebGL } from '@/lib/supportsWebGL';
import { useMediaQuery } from '@/lib/useMediaQuery';
import { layoutConstellation, type ConstellationGroup, type Label } from './constellation';
import { SceneBoundary } from './SceneBoundary';
import { useSceneActive } from './useSceneActive';

const ConstellationScene = dynamic(() => import('./ConstellationScene'), { ssr: false });

const labelClasses: Record<Label['kind'], string> = {
  hub: '-translate-x-1/2 -translate-y-[calc(100%+6px)] text-sm font-semibold text-primary',
  left: '-translate-x-[calc(100%+8px)] -translate-y-1/2',
  right: 'translate-x-2 -translate-y-1/2',
};

interface SkillsShowcaseProps {
  groups: readonly ConstellationGroup[];
  showList: string;
  showConstellation: string;
  /** A lista em texto, que é o equivalente acessível da constelação. */
  children: ReactNode;
}

export function SkillsShowcase(props: SkillsShowcaseProps) {
  const [failed, setFailed] = useState(false);
  const [listChosen, setListChosen] = useState(false);
  const desktop = useMediaQuery('(min-width: 1024px) and (pointer: fine)');
  const reducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');
  // `desktop` é falso no HTML do build, então o WebGL só é consultado no navegador.
  const available = desktop && !reducedMotion && !failed && supportsWebGL();
  const showing = available && !listChosen;

  return (
    <>
      {available && (
        <button
          type="button"
          onClick={() => setListChosen(!listChosen)}
          className="mb-4 flex min-h-11 cursor-pointer items-center rounded-lg border border-border px-4 text-sm text-primary hover:border-primary"
        >
          {listChosen ? props.showConstellation : props.showList}
        </button>
      )}
      {showing && <ConstellationView groups={props.groups} onError={() => setFailed(true)} />}
      <div className={showing ? 'sr-only' : undefined}>{props.children}</div>
    </>
  );
}

function ConstellationView({
  groups,
  onError,
}: {
  groups: readonly ConstellationGroup[];
  onError: () => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const labels = useRef<(HTMLElement | null)[]>([]);
  const [near, setNear] = useState(false);
  const active = useSceneActive(ref);
  const constellation = useMemo(() => layoutConstellation(groups), [groups]);

  // O canvas só é criado quando a seção está perto; a altura já fica reservada.
  useEffect(() => inView(ref.current!, () => setNear(true), { margin: '600px 0px' }), []);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      data-testid="constellation"
      className="relative overflow-hidden"
      style={{ height: constellation.height }}
    >
      {near && (
        <SceneBoundary onError={onError}>
          <div className="absolute inset-0">
            <ConstellationScene constellation={constellation} labels={labels} active={active} />
          </div>
        </SceneBoundary>
      )}
      {constellation.labels.map((label, i) => (
        <span
          key={`${label.kind}-${label.text}-${i}`}
          ref={(element) => {
            labels.current[i] = element;
          }}
          className="absolute top-1/2 left-1/2"
          // Posição de partida, antes do primeiro quadro da cena.
          style={{ transform: `translate(${label.position[0]}px, ${-label.position[1]}px)` }}
        >
          <span
            className={`absolute w-max ${labelClasses[label.kind]} ${label.technical ? 'font-mono text-xs' : label.kind === 'hub' ? '' : 'text-sm'}`}
          >
            {label.text}
          </span>
        </span>
      ))}
    </div>
  );
}
