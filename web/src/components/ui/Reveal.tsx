'use client';

import { inView } from 'motion';
import { animate } from 'motion/mini';
import { useEffect, useRef, type ReactNode } from 'react';
import { prefersReducedMotion } from '@/lib/prefersReducedMotion';

/**
 * Faz o conteúdo surgir quando entra na tela. O HTML nasce visível: só é
 * escondido, já no navegador, o que ainda está abaixo da tela.
 */
export function Reveal({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current!;
    if (prefersReducedMotion() || element.getBoundingClientRect().top < window.innerHeight) return;

    const show = () => element.removeAttribute('style');
    element.style.opacity = '0';
    element.style.transform = 'translateY(24px)';

    const stop = inView(
      element,
      () => {
        animate(
          element,
          { opacity: 1, transform: 'none' },
          { duration: 0.5, ease: 'easeOut' },
        ).then(show);
      },
      { margin: '0px 0px -80px 0px' },
    );

    return () => {
      stop();
      show();
    };
  }, []);

  return (
    <div ref={ref} data-reveal>
      {children}
    </div>
  );
}
