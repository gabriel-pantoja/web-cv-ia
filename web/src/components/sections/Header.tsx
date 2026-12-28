import { LanguageSelector } from '@/components/ui/LanguageSelector';
import type { Resume } from '@/content/types';
import { sectionIds } from '@/lib/sectionIds';

interface HeaderProps {
  locale: Resume['locale'];
  name: string;
  sections: Resume['sections'];
  ui: Resume['ui'];
}

export function Header({ locale, name, sections, ui }: HeaderProps) {
  return (
    <header className="sticky top-0 z-10 border-b border-border bg-background/90 backdrop-blur">
      <a
        href="#content"
        className="sr-only rounded-md bg-primary font-medium text-background focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-20 focus:inline-flex focus:min-h-11 focus:items-center focus:px-4"
      >
        {ui.skipToContent}
      </a>
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between px-5 md:px-8">
        <a href="#content" className="inline-flex min-h-11 items-center font-semibold">
          {name}
        </a>
        <nav
          aria-label={ui.navigation}
          className="order-last -mx-3 w-full min-w-0 overflow-x-auto lg:order-none lg:w-auto"
        >
          <ul className="flex">
            {Object.entries(sectionIds).map(([key, id]) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  className="inline-flex min-h-11 items-center px-3 text-sm whitespace-nowrap text-muted hover:text-primary"
                >
                  {sections[key as keyof typeof sectionIds]}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <LanguageSelector label={ui.languageSelector} current={locale} />
      </div>
    </header>
  );
}
