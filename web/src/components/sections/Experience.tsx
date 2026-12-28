import { Section } from '@/components/ui/Section';
import { TagList } from '@/components/ui/TagList';
import type { Job, UiText } from '@/content/types';
import { formatPeriod } from '@/lib/formatPeriod';
import { sectionIds } from '@/lib/sectionIds';

/** Quantos empregos, do mais recente para trás, começam com os detalhes abertos. */
const OPEN_JOBS = 2;

interface ExperienceProps {
  title: string;
  jobs: readonly Job[];
  ui: UiText;
}

export function Experience({ title, jobs, ui }: ExperienceProps) {
  return (
    <Section id={sectionIds.experience} title={title}>
      <ol className="ml-1.5 border-l border-border">
        {jobs.map((job, index) => (
          <li key={job.company} className="relative pb-10 pl-6 last:pb-0">
            <span
              aria-hidden="true"
              className="absolute top-2 -left-[5px] size-2.5 rounded-full bg-primary"
            />
            <JobEntry job={job} ui={ui} open={index < OPEN_JOBS} />
          </li>
        ))}
      </ol>
    </Section>
  );
}

function JobEntry({ job, ui, open }: { job: Job; ui: UiText; open: boolean }) {
  const hasSeveralPositions = job.positions.length > 1;

  return (
    <article>
      <h3 className="text-xl font-semibold">{job.company}</h3>
      <p className="text-sm text-muted">{job.context}</p>
      {job.note && <p className="text-sm text-muted">{job.note}</p>}
      <ul className="mt-3 space-y-1">
        {job.positions.map((position) => (
          <li key={position.role} className="flex flex-col sm:flex-row sm:gap-4">
            <span className="font-medium">{position.role}</span>
            <span className="text-muted tabular-nums">{formatPeriod(position.period, ui)}</span>
          </li>
        ))}
      </ul>
      <details open={open} className="group mt-2">
        <summary className="flex min-h-11 w-fit cursor-pointer items-center gap-2 pr-3 text-sm text-primary">
          {/* Seta própria: o `flex` esconde o marcador nativo. */}
          <span
            aria-hidden="true"
            className="size-1.5 -rotate-45 border-r-2 border-b-2 border-current group-open:rotate-45"
          />
          {ui.details}
          <span className="sr-only">: {job.company}</span>
        </summary>
        <div className="max-w-prose space-y-4 pt-1">
          {job.positions.map((position) => (
            <div key={position.role}>
              {hasSeveralPositions && <h4 className="mb-1 text-sm font-medium">{position.role}</h4>}
              <BulletList items={position.responsibilities} />
            </div>
          ))}
          {job.highlights.length > 0 && <BulletList items={job.highlights} />}
          <div>
            <h4 className="mb-2 text-sm font-medium">{ui.technologies}</h4>
            <TagList items={job.technologies} />
          </div>
        </div>
      </details>
    </article>
  );
}

function BulletList({ items }: { items: readonly string[] }) {
  return (
    <ul className="list-disc space-y-1 pl-5 marker:text-muted">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}
