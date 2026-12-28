import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { pt } from '@/content/pt';
import { Header } from './Header';

describe('Header', () => {
  it('links to each section', () => {
    render(<Header locale="pt-BR" name={pt.hero.name} sections={pt.sections} ui={pt.ui} />);

    const links = within(screen.getByRole('navigation', { name: pt.ui.navigation })).getAllByRole(
      'link',
    );
    expect(links.map((link) => link.getAttribute('href'))).toEqual([
      '#experience',
      '#skills',
      '#education',
      '#contact',
    ]);
  });

  it('offers the three languages and marks the current one', () => {
    render(<Header locale="en" name={pt.hero.name} sections={pt.sections} ui={pt.ui} />);

    const selector = within(screen.getByRole('navigation', { name: pt.ui.languageSelector }));
    expect(selector.getAllByRole('link').map((link) => link.getAttribute('href'))).toEqual([
      '/',
      '/en',
      '/es',
    ]);
    expect(selector.getByRole('link', { name: 'English' })).toHaveAttribute('aria-current', 'page');
  });
});
