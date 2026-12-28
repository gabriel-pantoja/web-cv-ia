import type { MetadataRoute } from 'next';
import { siteLocales } from '@/content/locales';
import { siteUrl } from '@/lib/siteUrl';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  if (!siteUrl) return [];
  return siteLocales.map(({ segment }) => ({ url: new URL(segment, siteUrl).href }));
}
