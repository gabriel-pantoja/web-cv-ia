import '@testing-library/jest-dom/vitest';
import { cleanup } from '@testing-library/react';
import { afterEach } from 'vitest';

afterEach(cleanup);

// O jsdom não desenha em canvas (sem WebGL) nem tem IntersectionObserver.
HTMLCanvasElement.prototype.getContext = () => null;
window.IntersectionObserver ??= class {
  observe() {}
  unobserve() {}
  disconnect() {}
} as unknown as typeof IntersectionObserver;
