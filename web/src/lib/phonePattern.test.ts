import { describe, expect, it } from 'vitest';
import { phonePattern } from './phonePattern';

// Números fictícios: nunca grave um telefone real no repositório.
describe('phonePattern', () => {
  it.each(['(11) 90000-0000', '+55 11 90000-0000', '11900000000', '(91) 9 0000-0000'])(
    'matches %s',
    (text) => {
      expect(text).toMatch(phonePattern);
    },
  );

  it.each(['2016-2026', 'ab11900000000cd', 'Jul/2021 – Abr/2022'])('ignores %s', (text) => {
    expect(text).not.toMatch(phonePattern);
  });
});
