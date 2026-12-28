import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { pt } from '@/content/pt';
import { Education } from './Education';

describe('Education', () => {
  it('shows courses, certifications and spoken languages', () => {
    render(<Education {...pt} />);

    for (const { course } of pt.education) expect(screen.getByText(course)).toBeInTheDocument();
    for (const item of pt.certifications) {
      expect(screen.getByText(item)).toBeInTheDocument();
    }
    for (const { name } of pt.spokenLanguages) {
      expect(screen.getByText(`${name}:`)).toBeInTheDocument();
    }
  });
});
