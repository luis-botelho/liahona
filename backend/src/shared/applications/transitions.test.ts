import { describe, expect, it } from 'vitest';

import { canRecruiterTransition } from './status.js';

describe('canRecruiterTransition', () => {
  it('permite avançar o pipeline a partir de APPLIED', () => {
    expect(canRecruiterTransition('APPLIED', 'REVIEWING')).toBe(true);
    expect(canRecruiterTransition('APPLIED', 'REJECTED')).toBe(true);
  });

  it('impede saltos que ignoram etapas intermediárias', () => {
    expect(canRecruiterTransition('APPLIED', 'APPROVED')).toBe(false);
    expect(canRecruiterTransition('APPLIED', 'INTERVIEW')).toBe(false);
    expect(canRecruiterTransition('REVIEWING', 'APPROVED')).toBe(true);
  });

  it('impede alterações em estados terminais', () => {
    expect(canRecruiterTransition('APPROVED', 'REVIEWING')).toBe(false);
    expect(canRecruiterTransition('REJECTED', 'INTERVIEW')).toBe(false);
    expect(canRecruiterTransition('WITHDRAWN', 'REVIEWING')).toBe(false);
  });
});
