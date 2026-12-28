import { describe, expect, it } from 'vitest';
import { en } from '@/content/en';
import { pt } from '@/content/pt';
import { buildMetadata } from './buildMetadata';

describe('buildMetadata', () => {
  it('uses the texts and the preview image of the language', () => {
    const metadata = buildMetadata(en);

    expect(metadata.title).toBe(en.meta.title);
    expect(metadata.openGraph).toMatchObject({ locale: 'en_US', images: [{ url: '/og/en.png' }] });
  });

  it('does not invent addresses when the site URL is unknown', () => {
    const metadata = buildMetadata(pt);

    expect(metadata.metadataBase).toBeUndefined();
    expect(metadata.alternates).toBeUndefined();
  });

  it('links the three languages when the site URL is known', () => {
    const metadata = buildMetadata(en, 'https://cv.example');

    expect(metadata.metadataBase).toEqual(new URL('https://cv.example'));
    expect(metadata.alternates).toEqual({
      canonical: '/en',
      languages: { 'pt-BR': '/', en: '/en', es: '/es', 'x-default': '/' },
    });
  });
});
