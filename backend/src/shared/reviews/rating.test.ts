import { describe, expect, it } from 'vitest';

import { calculateAverageRating, isValidRating } from './rating.js';

describe('isValidRating', () => {
  it('aceita inteiros de 1 a 5', () => {
    expect(isValidRating(1)).toBe(true);
    expect(isValidRating(5)).toBe(true);
  });

  it('rejeita valores fora da escala e não inteiros', () => {
    expect(isValidRating(0)).toBe(false);
    expect(isValidRating(6)).toBe(false);
    expect(isValidRating(4.5)).toBe(false);
    expect(isValidRating(NaN)).toBe(false);
  });
});

describe('calculateAverageRating', () => {
  it('retorna zero quando não há avaliações', () => {
    expect(calculateAverageRating([])).toBe(0);
  });

  it('arredonda a média em uma casa decimal', () => {
    expect(calculateAverageRating([5, 4, 4])).toBe(4.3);
    expect(calculateAverageRating([5, 5])).toBe(5);
  });
});
