/** Aceita apenas URLs http(s) absolutas, evitando esquemas executáveis. */
export function isValidAvatarUrl(value: string): boolean {
  const normalized = value.trim();

  if (!normalized || normalized.length > 500) return false;

  try {
    const url = new URL(normalized);
    return url.protocol === 'http:' || url.protocol === 'https:';
  } catch {
    return false;
  }
}
