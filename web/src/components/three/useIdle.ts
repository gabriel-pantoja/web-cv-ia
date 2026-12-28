import { useEffect, useState } from 'react';

/** `true` quando o navegador termina o trabalho urgente, como mostrar o texto. */
export function useIdle(): boolean {
  const [idle, setIdle] = useState(false);

  useEffect(() => {
    const done = () => setIdle(true);
    // O Safari não tem requestIdleCallback.
    if (typeof window.requestIdleCallback === 'function') {
      const id = window.requestIdleCallback(done, { timeout: 2000 });
      return () => window.cancelIdleCallback(id);
    }
    const id = window.setTimeout(done, 200);
    return () => window.clearTimeout(id);
  }, []);

  return idle;
}
