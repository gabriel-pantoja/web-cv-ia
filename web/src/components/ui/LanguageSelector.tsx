import { siteLocales } from '@/content/locales';
import type { Resume } from '@/content/types';

interface LanguageSelectorProps {
  label: string;
  current: Resume['locale'];
}

export function LanguageSelector({ label, current }: LanguageSelectorProps) {
  return (
    <nav aria-label={label}>
      <ul className="flex">
        {siteLocales.map(({ segment, label, name, resume }) => (
          <li key={label}>
            {/* Carga completa de propósito: animações e cenas recomeçam no outro idioma. */}
            <a
              href={`/${segment}`}
              hrefLang={resume.locale}
              lang={resume.locale}
              aria-current={resume.locale === current ? 'page' : undefined}
              className="inline-flex min-h-11 min-w-11 items-center justify-center text-sm text-muted hover:text-primary aria-[current=page]:font-semibold aria-[current=page]:text-primary"
            >
              <span aria-hidden="true">{label}</span>
              <span className="sr-only">{name}</span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
