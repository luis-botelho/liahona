/**
 * Aceita apenas URLs http(s) absolutas e sem credenciais embutidas.
 * URLs relativas, `javascript:`, `data:` e similares são rejeitadas.
 */
export function safeHttpUrl(value: string): string | null {
  const trimmed = value.trim();

  if (!trimmed) return null;

  try {
    const url = new URL(trimmed);

    if (url.protocol !== "http:" && url.protocol !== "https:") return null;
    if (url.username || url.password) return null;

    return url.href;
  } catch {
    return null;
  }
}

/** Link externo seguro para uso em `href` (sempre com http ou https). */
export function safeExternalHref(value: string): string | null {
  return safeHttpUrl(value);
}
