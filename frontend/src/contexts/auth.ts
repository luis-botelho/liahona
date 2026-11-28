import { createContext } from "react";

export type UserRole = "WORKER" | "RECRUITER" | "ADMIN";

export interface AuthUser {
  id: string;
  name: string;
  avatarUrl?: string | null;
  email: string;
  role: UserRole;
}

export interface LoginData {
  token: string;
  user: AuthUser;
}

export interface AuthContextData {
  user: AuthUser | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;

  login: (data: LoginData) => void;
  logout: () => Promise<void>;
  refreshUser: () => Promise<void>;
}

export const AuthContext = createContext<AuthContextData | null>(null);
