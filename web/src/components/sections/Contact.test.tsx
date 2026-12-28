import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { pt } from '@/content/pt';
import { Contact } from './Contact';

describe('Contact', () => {
  it('offers only e-mail, LinkedIn and GitHub', () => {
    render(<Contact title="Contato" contact={pt.contact} ui={pt.ui} />);

    expect(screen.getByText(pt.contact.email)).toBeInTheDocument();
    expect(screen.getAllByRole('link').map((link) => link.getAttribute('href'))).toEqual([
      pt.contact.linkedinUrl,
      pt.contact.githubUrl,
    ]);
    for (const link of screen.getAllByRole('link')) {
      expect(link).toHaveAttribute('target', '_blank');
    }
  });
});
