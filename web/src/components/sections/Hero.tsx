import Image from 'next/image';
import { HeroBackground } from '@/components/three/HeroBackground';
import { ButtonLink } from '@/components/ui/ButtonLink';
import type { Resume } from '@/content/types';

interface HeroProps {
  hero: Resume['hero'];
  contact: Resume['contact'];
  ui: Resume['ui'];
}

export function Hero({ hero, contact, ui }: HeroProps) {
  return (
    <div className="relative isolate">
      <HeroBackground />
      <div className="mx-auto flex max-w-5xl flex-col-reverse gap-8 px-5 py-12 md:flex-row md:items-center md:justify-between md:px-8 md:py-20">
        <div className="max-w-2xl">
          <h1 className="text-4xl font-semibold tracking-tight md:text-5xl lg:text-6xl">
            {hero.name}
          </h1>
          <p className="mt-3 text-lg font-medium text-primary md:text-xl">{hero.role}</p>
          <p className="mt-5 text-xl text-balance md:text-2xl">{hero.tagline}</p>
          <ul className="mt-5 space-y-1 text-muted">
            <li>{hero.location}</li>
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href={contact.linkedinUrl} variant="primary">
              {ui.linkedinAction}
            </ButtonLink>
            <ButtonLink href={contact.githubUrl} variant="secondary">
              {ui.githubAction}
            </ButtonLink>
          </div>
        </div>
        <Image
          src="/foto-perfil.webp"
          alt={ui.photoAlt}
          width={288}
          height={288}
          loading="eager"
          fetchPriority="high"
          className="size-40 shrink-0 rounded-2xl border border-border md:size-72"
        />
      </div>
    </div>
  );
}
