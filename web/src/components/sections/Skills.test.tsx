import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { pt } from '@/content/pt';
import { Skills } from './Skills';

describe('Skills', () => {
  it('shows each group, using the mono font only for technologies', () => {
    render(<Skills title="Competências" groups={pt.skillGroups} ui={pt.ui} />);

    for (const { title } of pt.skillGroups) {
      expect(screen.getByText(title)).toBeInTheDocument();
    }
    expect(screen.getByText('NestJS')).toHaveClass('font-mono');
    expect(screen.getByText('Scrum')).not.toHaveClass('font-mono');
  });
});
