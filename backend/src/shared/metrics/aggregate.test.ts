import { describe, expect, it } from 'vitest';

import { average, monthlySeries, percentage } from './aggregate.js';

describe('percentage', () => {
  it('retorna zero quando não há total', () => {
    expect(percentage(0, 0)).toBe(0);
  });

  it('arredonda em uma casa decimal', () => {
    expect(percentage(1, 3)).toBe(33.3);
    expect(percentage(1, 1)).toBe(100);
  });
});

describe('average', () => {
  it('retorna zero para lista vazia', () => {
    expect(average([])).toBe(0);
  });

  it('calcula média arredondada', () => {
    expect(average([5, 4, 4])).toBe(4.3);
  });
});

describe('monthlySeries', () => {
  const now = new Date('2026-11-15T12:00:00.000Z');

  it('gera meses cronológicos inclusive o atual', () => {
    const series = monthlySeries([], now, 3);

    expect(series).toEqual([
      { label: '2026-09', count: 0 },
      { label: '2026-10', count: 0 },
      { label: '2026-11', count: 0 },
    ]);
  });

  it('conta apenas datas dentro da janela', () => {
    const dates = [
      new Date('2026-09-01T00:00:00.000Z'),
      new Date('2026-09-30T23:59:59.000Z'),
      new Date('2026-10-05T00:00:00.000Z'),
      new Date('2026-11-15T00:00:00.000Z'),
      new Date('2026-08-31T23:59:59.000Z'),
    ];

    expect(monthlySeries(dates, now, 3)).toEqual([
      { label: '2026-09', count: 2 },
      { label: '2026-10', count: 1 },
      { label: '2026-11', count: 1 },
    ]);
  });
});
