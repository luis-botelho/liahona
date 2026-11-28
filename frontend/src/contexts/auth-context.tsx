import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

import { useQueryClient } from "@tanstack/react-query";

import {
  AuthContext,
  type AuthUser,
  type LoginData,
} from "./auth";

import {
  clearSession,
  getSession,
  saveSession,
} from "@/services/auth-storage";
import {
  getMe,
  logout as logoutRequest,
} from "@/features/auth/services/auth.service";

interface AuthProviderProps {
  children: ReactNode;
}

interface AuthState {
  user: AuthUser | null;
  token: string | null;
  isLoading: boolean;
}

const EMPTY_STATE: AuthState = {
  user: null,
  token: null,
  isLoading: false,
};

export function AuthProvider({
  children,
}: AuthProviderProps) {
  const queryClient = useQueryClient();

  const [state, setState] = useState<AuthState>(() => {
    const session = getSession() as LoginData | null;

    if (!session) return EMPTY_STATE;

    return {
      user: session.user,
      token: session.token,
      isLoading: true,
    };
  });

  const { user, token, isLoading } = state;

  const login = useCallback((data: LoginData) => {
    // Evita que dados em cache de outro usuário vazem para a nova sessão.
    queryClient.clear();
    setState({
      user: data.user,
      token: data.token,
      isLoading: false,
    });
    saveSession(data);
  }, [queryClient]);

  const logout = useCallback(async () => {
    try {
      await logoutRequest();
    } catch {
      // Mesmo sem conexão, a sessão local precisa ser encerrada.
    }

    clearSession();
    setState(EMPTY_STATE);
    queryClient.clear();
  }, [queryClient]);

  const refreshUser = useCallback(async () => {
    if (!getSession()?.token) return;

    try {
      const me = await getMe();
      setState((current) =>
        current.token
          ? { ...current, user: me, isLoading: false }
          : current,
      );
    } catch {
      clearSession();
      setState(EMPTY_STATE);
      queryClient.clear();
    }
  }, [queryClient]);

  useEffect(() => {
    if (!state.token) return;

    let active = true;

    // Validação assíncrona da sessão: o estado só muda após a resposta da API.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    void refreshUser().finally(() => {
      if (active) {
        setState((current) => ({ ...current, isLoading: false }));
      }
    });

    return () => {
      active = false;
    };
  }, [state.token, refreshUser]);

  const value = useMemo(
    () => ({
      user,
      token,
      isAuthenticated: Boolean(token),
      isLoading,
      login,
      logout,
      refreshUser,
    }),
    [user, token, isLoading, login, logout, refreshUser],
  );

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}
