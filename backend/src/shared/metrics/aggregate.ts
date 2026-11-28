/** Funções puras de agregação usadas pelo endpoint de indicadores. */

export function percentage(part: number, total: number): number {
  if (total <= 0) return 0;

  return Math.round((part / total) * 1000) / 10;
}

export function average(values: number[]): number {
  if (values.length === 0) return 0;

  const sum = values.reduce((total, value) => total + value, 0);

  return Math.round((sum / values.length) * 10) / 10;
}

export interface MonthlyPoint {
  label: string;
  count: number;
}

/**
 * Série mensal dos últimos `months` meses (inclusive o atual), em ordem
 * cronológica. Datas fora da janela são descartadas.
 */
export function monthlySeries(
  dates: Date[],
  now: Date,
  months = 6,
): MonthlyPoint[] {
  const points: MonthlyPoint[] = [];

  for (let offset = months - 1; offset >= 0; offset -= 1) {
    const reference = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() - offset, 1));
    const year = reference.getUTCFullYear();
    const month = reference.getUTCMonth();
    const nextMonth = new Date(Date.UTC(year, month + 1, 1));

    const count = dates.filter((date) => {
      const time = date.getTime();

      return (
        time >= reference.getTime() &&
        time < nextMonth.getTime()
      );
    }).length;

    points.push({
      label: `${year}-${String(month + 1).padStart(2, '0')}`,
      count,
    });
  }

  return points;
}
