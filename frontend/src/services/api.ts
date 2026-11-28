import axios from "axios";

import {
  getSession,
  clearSession,
} from "./auth-storage";

const API_URL =
  (import.meta.env.VITE_API_URL as string | undefined)?.trim() ||
  "http://localhost:3344";

export const api = axios.create({
  baseURL: API_URL,
  timeout: 15000,
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use((config) => {
  const session = getSession();

  if (session?.token) {
    config.headers.Authorization = `Bearer ${session.token}`;
  }

  return config;
});

function isAuthEndpoint(url: string): boolean {
  return url.includes("/login") || url.startsWith("/auth/");
}

api.interceptors.response.use(
  (response) => response,

  (error) => {
    const url = String(error.config?.url ?? "");

    // Falha de login ou de validação de sessão é tratada pela tela/contexto,
    // sem recarregar a página nem descartar o returnTo atual.
    if (error.response?.status === 401 && !isAuthEndpoint(url)) {
      clearSession();

      // Evita carregar parâmetros de busca no returnTo (podem conter termos pessoais).
      const current = window.location.pathname;
      const isPublicAuthPage =
        current.startsWith("/login") ||
        current.startsWith("/register") ||
        current.startsWith("/forgot-password") ||
        current.startsWith("/reset-password");

      if (!isPublicAuthPage) {
        window.location.href = `/login?returnTo=${encodeURIComponent(current)}`;
      }
    }

    return Promise.reject(error);
  },
);
