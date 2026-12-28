import { Contact } from '@/components/sections/Contact';
import { Education } from '@/components/sections/Education';
import { Experience } from '@/components/sections/Experience';
import { Header } from '@/components/sections/Header';
import { Hero } from '@/components/sections/Hero';
import { Skills } from '@/components/sections/Skills';
import { findResume } from '@/content/locales';

export default async function HomePage({ params }: PageProps<'/[[...lang]]'>) {
  const resume = findResume((await params).lang);
  const { locale, hero, sections, ui, contact } = resume;

  return (
    <>
      <Header locale={locale} name={hero.name} sections={sections} ui={ui} />
      <main id="content" tabIndex={-1}>
        {/* O topo ocupa a largura toda, por causa da cena 3D. */}
        <Hero hero={hero} contact={contact} ui={ui} />
        <div className="mx-auto max-w-5xl px-5 pb-10 md:px-8">
          <Experience title={sections.experience} jobs={resume.jobs} ui={ui} />
          <Skills title={sections.skills} groups={resume.skillGroups} ui={ui} />
          <Education
            sections={sections}
            education={resume.education}
            certifications={resume.certifications}
            spokenLanguages={resume.spokenLanguages}
          />
          <Contact title={sections.contact} contact={contact} ui={ui} />
        </div>
      </main>
    </>
  );
}
