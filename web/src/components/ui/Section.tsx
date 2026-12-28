import type { ReactNode } from 'react';
import { Reveal } from './Reveal';

interface SectionProps {
  id: string;
  title: string;
  children: ReactNode;
}

export function Section({ id, title, children }: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="scroll-mt-28 border-t border-border py-12 md:py-16 lg:scroll-mt-20"
    >
      <Reveal>
        <h2 id={`${id}-title`} className="mb-8 text-2xl font-semibold tracking-tight md:text-3xl">
          {title}
        </h2>
        {children}
      </Reveal>
    </section>
  );
}
