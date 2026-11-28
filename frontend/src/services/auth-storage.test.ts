import { beforeEach, describe, expect, it } from "vitest";

import {
  clearSession,
  getSession,
  saveSession,
  STORAGE_KEY,
} from "./auth-storage";
import type { LoginData } from "@/contexts/auth";

const store = new Map<string, string>();

const localStorageStub = {
  getItem: (key: string) => store.get(key) ?? null,
  setItem: (key: string, value: string) => void store.set(key, value),
  removeItem: (key: string) => void store.delete(key),
  clear: () => store.clear(),
  key: (index: number) => [...store.keys()][index] ?? null,
  get length() {
    return store.size;
  },
};

function base64Url(value: string): string {
  return btoa(value).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function makeJwt(expiresAtSeconds: number): string {
  const header = base64Url(JSON.stringify({ alg: "HS256" }));
  const payload = base64Url(
    JSON.stringify({ sub: "user-1", exp: expiresAtSeconds }),
  );

  return `${header}.${payload}.signature`;
}

const session: LoginData = {
  token: makeJwt(Math.floor(Date.now() / 1000) + 3600),
  user: {
    id: "user-1",
    name: "Ana",
    email: "ana@example.com",
    role: "WORKER",
  },
};

describe("auth-storage", () => {
  beforeEach(() => {
    store.clear();
    Object.defineProperty(globalThis, "localStorage", {
      configurable: true,
      value: localStorageStub,
    });
  });

  it("salva e recupera uma sessão válida", () => {
    saveSession(session);
    expect(getSession()).toEqual(session);
  });

  it("descarta token expirado", () => {
    saveSession({
      ...session,
      token: makeJwt(Math.floor(Date.now() / 1000) - 10),
    });
    expect(getSession()).toBeNull();
    expect(localStorageStub.getItem(STORAGE_KEY)).toBeNull();
  });

  it("não quebra com JSON corrompido", () => {
    localStorageStub.setItem(STORAGE_KEY, "{invalid");
    expect(getSession()).toBeNull();
    expect(localStorageStub.getItem(STORAGE_KEY)).toBeNull();
  });

  it("remove a sessão ao fazer logout", () => {
    saveSession(session);
    clearSession();
    expect(getSession()).toBeNull();
  });
});
