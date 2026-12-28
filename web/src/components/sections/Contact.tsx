import { ButtonLink } from '@/components/ui/ButtonLink';
import { Section } from '@/components/ui/Section';
import type { Resume } from '@/content/types';
import { sectionIds } from '@/lib/sectionIds';

interface ContactProps {
  title: string;
  contact: Resume['contact'];
  ui: Resume['ui'];
}

export function Contact({ title, contact, ui }: ContactProps) {
  return (
    <Section id={sectionIds.contact} title={title}>
      {/* O endereço fica visível para quem não usa programa de e-mail. */}
      <p className="mb-5 text-lg break-all">{contact.email}</p>
      <div className="flex flex-wrap gap-3">
        <ButtonLink href={contact.linkedinUrl} variant="primary">
          {ui.linkedinAction}
        </ButtonLink>
        <ButtonLink href={contact.githubUrl} variant="secondary">
          {ui.githubAction}
        </ButtonLink>
      </div>
    </Section>
  );
}
