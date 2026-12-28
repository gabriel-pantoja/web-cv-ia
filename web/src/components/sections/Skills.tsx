import { SkillsShowcase } from '@/components/three/SkillsShowcase';
import { Section } from '@/components/ui/Section';
import { TagList } from '@/components/ui/TagList';
import type { SkillGroup, UiText } from '@/content/types';
import { sectionIds } from '@/lib/sectionIds';

interface SkillsProps {
  title: string;
  groups: readonly SkillGroup[];
  ui: UiText;
}

export function Skills({ title, groups, ui }: SkillsProps) {
  return (
    <Section id={sectionIds.skills} title={title}>
      <SkillsShowcase
        groups={groups}
        showList={ui.showList}
        showConstellation={ui.showConstellation}
      >
        <dl className="space-y-6">
          {groups.map((group) => (
            <div key={group.title} className="md:grid md:grid-cols-[14rem_1fr] md:gap-4">
              <dt className="mb-2 font-medium md:mb-0">{group.title}</dt>
              <dd>
                <TagList items={group.items} technical={group.technical} />
              </dd>
            </div>
          ))}
        </dl>
      </SkillsShowcase>
    </Section>
  );
}
