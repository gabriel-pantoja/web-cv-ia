import { act, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { supportsWebGL } from '@/lib/supportsWebGL';
import { HeroBackground } from './HeroBackground';

vi.mock('next/dynamic', () => ({
  default: () =>
    function FakeScene({ lite, active }: { lite: boolean; active: boolean }) {
      return <div data-testid="scene" data-lite={lite} data-active={active} />;
    },
}));
vi.mock('@/lib/supportsWebGL', () => ({ supportsWebGL: vi.fn() }));

let matching: string[];
let intersect: (isIntersecting: boolean) => void;

beforeEach(() => {
  matching = [];
  vi.useFakeTimers();
  vi.mocked(supportsWebGL).mockReturnValue(true);
  vi.stubGlobal('matchMedia', (query: string) => ({
    matches: matching.some((feature) => query.includes(feature)),
    addEventListener: () => {},
    removeEventListener: () => {},
  }));
  vi.stubGlobal(
    'IntersectionObserver',
    class {
      constructor(callback: (entries: { isIntersecting: boolean }[]) => void) {
        intersect = (isIntersecting) => callback([{ isIntersecting }]);
      }
      observe() {}
      disconnect() {}
    },
  );
});

afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

function renderAndWait() {
  render(<HeroBackground />);
  act(() => vi.runAllTimers());
}

describe('HeroBackground', () => {
  it('loads the scene only after the browser is idle', () => {
    render(<HeroBackground />);
    expect(screen.queryByTestId('scene')).not.toBeInTheDocument();

    act(() => vi.runAllTimers());
    expect(screen.getByTestId('scene')).toHaveAttribute('data-lite', 'false');
  });

  it('stays static with reduced motion', () => {
    matching = ['prefers-reduced-motion'];
    renderAndWait();

    expect(screen.queryByTestId('scene')).not.toBeInTheDocument();
  });

  it('stays static without WebGL', () => {
    vi.mocked(supportsWebGL).mockReturnValue(false);
    renderAndWait();

    expect(screen.queryByTestId('scene')).not.toBeInTheDocument();
  });

  it('asks for the light version on phones', () => {
    matching = ['max-width'];
    renderAndWait();

    expect(screen.getByTestId('scene')).toHaveAttribute('data-lite', 'true');
  });

  it('pauses the scene off screen', () => {
    renderAndWait();
    act(() => intersect(false));

    expect(screen.getByTestId('scene')).toHaveAttribute('data-active', 'false');
  });
});
