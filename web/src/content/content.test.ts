import { describe, expect, it } from 'vitest';
import { phonePattern } from '@/lib/phonePattern';
import { findResume, siteLocales } from './locales';
import { pt } from './pt';
import type { Resume } from './types';

function allTexts(value: unknown): string[] {
  if (typeof value === 'string') return [value];
  if (value === null || typeof value !== 'object') return [];
  return Object.values(value).flatMap(allTexts);
}

/** O que não se traduz: se divergir do português, a tradução mudou um fato. */
function facts(resume: Resume) {
  return {
    name: resume.hero.name,
    contact: resume.contact,
    jobs: resume.jobs.map((job) => ({
      periods: job.positions.map((position) => position.period),
      bullets: job.positions.map((position) => position.responsibilities.length),
      highlights: job.highlights.length,
      technologies: job.technologies,
    })),
    skills: resume.skillGroups.map((group) => [group.items.length, group.technical]),
    education: resume.education.map(({ startYear, endYear }) => [startYear, endYear]),
    certifications: resume.certifications.length,
    spokenLanguages: resume.spokenLanguages.length,
  };
}

/** Todos os números do currículo, na ordem em que aparecem. */
function numbers(resume: Resume) {
  return allTexts(resume).join(' ').match(/\d+/g);
}

describe.each(siteLocales)('$label content', ({ segment, resume }) => {
  it('tells the same facts and numbers as the Portuguese one', () => {
    expect(facts(resume)).toEqual(facts(pt));
    expect(numbers(resume)).toEqual(numbers(pt));
  });

  it('is found by its URL segment', () => {
    expect(findResume(segment ? [segment] : undefined)).toBe(resume);
  });

  it('contains no phone number', () => {
    for (const text of allTexts(resume)) expect(text).not.toMatch(phonePattern);
  });
});
