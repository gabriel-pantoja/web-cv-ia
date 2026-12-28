import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { en } from '@/content/en';
import { pt } from '@/content/pt';
import HomePage from './page';

vi.mock('@/components/three/HeroBackground', () => ({ HeroBackground: () => null }));

// A página é um componente assíncrono: resolve antes de renderizar.
async function renderPage(lang?: string[]) {
  render(await HomePage({ params: Promise.resolve({ lang }), searchParams: Promise.resolve({}) }));
}

describe('HomePage', () => {
  it('shows the name as the main heading', async () => {
    await renderPage();

    expect(screen.getByRole('heading', { level: 1, name: pt.hero.name })).toBeInTheDocument();
  });

  it.each([
    ['Portuguese', undefined, pt],
    ['English', ['en'], en],
  ])('shows the %s sections in the design system order', async (_, lang, resume) => {
    await renderPage(lang);

    const titles = screen.getAllByRole('heading', { level: 2 }).map((h) => h.textContent);
    const { experience, skills, education, contact } = resume.sections;
    expect(titles).toEqual([experience, skills, education, contact]);
  });
});
