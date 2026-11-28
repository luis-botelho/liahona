import { api } from "@/services/api";

import type { AuthUser } from "@/contexts/auth";

interface ApiResponse<T> {
  success: boolean;
  data: T;
}

// ----------------------
// Register
// ----------------------

export interface RegisterRequest {
  name: string;
  email: string;
  password: string;
  role: "WORKER" | "RECRUITER";
}

export async function register(data: RegisterRequest): Promise<AuthUser> {
  const response = await api.post<ApiResponse<AuthUser>>("/register", data);
  return response.data.data;
}

// ----------------------
// Login / sessão
// ----------------------

export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  token: string;
  user: AuthUser;
}

export async function login(data: LoginRequest): Promise<LoginResponse> {
  const response = await api.post<ApiResponse<LoginResponse>>("/login", data);
  return response.data.data;
}

export async function getMe(): Promise<AuthUser> {
  const response = await api.get<ApiResponse<AuthUser>>("/auth/me");
  return response.data.data;
}

export async function logout(): Promise<void> {
  await api.post("/auth/logout");
}

// ----------------------
// Recuperação de senha
// ----------------------

export interface ForgotPasswordResponse {
  success: boolean;
  message: string;
  devToken?: string;
}

export async function forgotPassword(
  email: string,
): Promise<ForgotPasswordResponse> {
  const response = await api.post<ForgotPasswordResponse>(
    "/auth/forgot-password",
    { email },
  );
  return response.data;
}

export async function resetPassword(token: string, password: string) {
  const response = await api.post<{ success: boolean; message: string }>(
    "/auth/reset-password",
    { token, password },
  );
  return response.data;
}
