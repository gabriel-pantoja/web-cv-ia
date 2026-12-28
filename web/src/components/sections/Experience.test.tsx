import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { pt } from '@/content/pt';
import { Experience } from './Experience';

function renderExperience() {
  return render(<Experience title="Experiência" jobs={pt.jobs} ui={pt.ui} />);
}

describe('Experience', () => {
  it('lists every company', () => {
    renderExperience();

    for (const { company } of pt.jobs) {
      expect(screen.getByRole('heading', { level: 3, name: company })).toBeInTheDocument();
    }
  });

  it('starts with only the two most recent jobs open', () => {
    const { container } = renderExperience();

    const open = [...container.querySelectorAll('details')].map((details) => details.open);
    expect(open).toEqual(pt.jobs.map((_, index) => index < 2));
  });

  it('shows the formatted period of the current job', () => {
    renderExperience();

    expect(screen.getByText('Jul/2026 – atual')).toBeInTheDocument();
  });
});
