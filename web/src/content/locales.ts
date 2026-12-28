import { en } from './en';
import { es } from './es';
import { pt } from './pt';
import type { Resume } from './types';

export interface SiteLocale {
  /** Trecho da URL; vazio no idioma padrão. */
  segment: string;
  /** Sigla do seletor e nome do idioma, escrito nele mesmo. */
  label: string;
  name: string;
  resume: Resume;
}

export const siteLocales: readonly SiteLocale[] = [
  { segment: '', label: 'PT', name: 'Português', resume: pt },
  { segment: 'en', label: 'EN', name: 'English', resume: en },
  { segment: 'es', label: 'ES', name: 'Español', resume: es },
];

/** `lang` é o parâmetro de app/[[...lang]]: ausente em `/`. */
export function findResume(lang?: readonly string[]): Resume {
  const segment = lang?.join('/') ?? '';
  return siteLocales.find((locale) => locale.segment === segment)!.resume;
}
