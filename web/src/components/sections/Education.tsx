import { Section } from '@/components/ui/Section';
import type { Resume } from '@/content/types';
import { formatYears } from '@/lib/formatPeriod';
import { sectionIds } from '@/lib/sectionIds';

type EducationProps = Pick<Resume, 'sections' | 'education' | 'certifications' | 'spokenLanguages'>;

export function Education({
  sections,
  education,
  certifications,
  spokenLanguages,
}: EducationProps) {
  return (
    <Section id={sectionIds.education} title={sections.education}>
      <ul className="space-y-4">
        {education.map((item) => (
          <li key={item.course}>
            <p className="font-medium">{item.course}</p>
            <p className="text-sm text-muted tabular-nums">
              {item.institution}, {formatYears(item.startYear, item.endYear)}
            </p>
          </li>
        ))}
      </ul>

      <h3 className="mt-10 mb-4 text-xl font-semibold">{sections.certifications}</h3>
      <ul className="gap-x-6 md:columns-2">
        {certifications.map((item) => (
          <li key={item} className="mb-1 break-inside-avoid">
            {item}
          </li>
        ))}
      </ul>

      <h3 className="mt-10 mb-4 text-xl font-semibold">{sections.spokenLanguages}</h3>
      <ul className="space-y-2">
        {spokenLanguages.map((language) => (
          <li key={language.name}>
            <span className="font-medium">{language.name}:</span> {language.level}
            {language.note && <span className="block text-sm text-muted">{language.note}</span>}
          </li>
        ))}
      </ul>
    </Section>
  );
}
