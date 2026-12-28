import type { Metadata } from 'next';
import { siteLocales } from '@/content/locales';
import type { Resume } from '@/content/types';

export const ogImageSize = { width: 1200, height: 630 };

const openGraphLocales = { 'pt-BR': 'pt_BR', en: 'en_US', es: 'es_ES' } as const;

export const ogImageFile = (segment: string) => `${segment || 'pt'}.png`;

export function buildMetadata(resume: Resume, siteUrl?: string): Metadata {
  const { locale, meta, hero } = resume;
  const { segment } = siteLocales.find((site) => site.resume.locale === locale)!;
  const image = {
    url: `/og/${ogImageFile(segment)}`,
    alt: meta.title,
    type: 'image/png',
    ...ogImageSize,
  };

  return {
    title: meta.title,
    description: meta.description,
    authors: [{ name: hero.name }],
    openGraph: {
      type: 'website',
      title: meta.title,
      description: meta.description,
      siteName: hero.name,
      locale: openGraphLocales[locale],
      images: [image],
      ...(siteUrl && { url: `/${segment}` }),
    },
    twitter: { card: 'summary_large_image', images: [image] },
    // Endereços absolutos só existem quando o endereço do site é conhecido.
    ...(siteUrl && {
      metadataBase: new URL(siteUrl),
      alternates: {
        canonical: `/${segment}`,
        languages: {
          ...Object.fromEntries(siteLocales.map((s) => [s.resume.locale, `/${s.segment}`])),
          'x-default': '/',
        },
      },
    }),
  };
}
