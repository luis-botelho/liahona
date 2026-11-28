import type { LoginData } from "@/contexts/auth";

const STORAGE_KEY = "liahona.auth";

export function saveSession(data: LoginData) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

function isJwtExpired(token: string): boolean {
  const parts = token.split(".");

  if (parts.length !== 3) return true;

  try {
    const base64 = parts[1].replace(/-/g, "+").replace(/_/g, "/");
    const payload = JSON.parse(atob(base64)) as { exp?: number };

    if (typeof payload.exp !== "number") return true;

    return payload.exp * 1000 <= Date.now();
  } catch {
    return true;
  }
}

export function getSession(): LoginData | null {
  const storage = localStorage.getItem(STORAGE_KEY);

  if (!storage) return null;

  try {
    const session = JSON.parse(storage) as LoginData;

    if (
      !session ||
      typeof session.token !== "string" ||
      !session.user ||
      typeof session.user.id !== "string" ||
      isJwtExpired(session.token)
    ) {
      clearSession();
      return null;
    }

    return session;
  } catch {
    clearSession();
    return null;
  }
}

export function clearSession() {
  localStorage.removeItem(STORAGE_KEY);
}

export { STORAGE_KEY };
