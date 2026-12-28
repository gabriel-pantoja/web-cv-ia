import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { pt } from '@/content/pt';
import { Hero } from './Hero';

vi.mock('@/components/three/HeroBackground', () => ({ HeroBackground: () => null }));

describe('Hero', () => {
  it('introduces the person with photo and contacts', () => {
    render(<Hero hero={pt.hero} contact={pt.contact} ui={pt.ui} />);

    expect(screen.getByRole('img', { name: pt.ui.photoAlt })).toBeInTheDocument();
    expect(screen.getByText(pt.hero.tagline)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: pt.ui.linkedinAction })).toHaveAttribute(
      'href',
      pt.contact.linkedinUrl,
    );
    expect(screen.getByRole('link', { name: pt.ui.githubAction })).toHaveAttribute(
      'href',
      pt.contact.githubUrl,
    );
  });
});
