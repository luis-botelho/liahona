import { api } from "@/services/api";
import type { UserRole } from "@/contexts/auth";

import type {
  AdminListResponse,
  AdminOpportunity,
  AdminOverview,
  AdminSetting,
  AdminUser,
} from "../types/admin";
import type { AdminMetrics } from "../types/metrics";

interface ApiResponse<T> {
  success: true;
  data: T;
}

function buildQuery(params: Record<string, string | number | undefined>) {
  const search = new URLSearchParams();

  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== "") {
      search.set(key, String(value));
    }
  });

  const query = search.toString();
  return query ? `?${query}` : "";
}

export async function getAdminOverview(): Promise<AdminOverview> {
  const response = await api.get<ApiResponse<AdminOverview>>("/admin/overview");
  return response.data.data;
}

export async function getAdminMetrics(): Promise<AdminMetrics> {
  const response = await api.get<ApiResponse<AdminMetrics>>("/admin/metrics");
  return response.data.data;
}

export async function listAdminUsers(params: {
  page?: number;
  q?: string;
  role?: UserRole;
}): Promise<AdminListResponse<AdminUser>> {
  const response = await api.get<AdminListResponse<AdminUser>>(
    `/admin/users${buildQuery(params)}`,
  );
  return response.data;
}

export async function updateAdminUserRole(id: string, role: UserRole) {
  await api.patch(`/admin/users/${id}/role`, { role });
}

export async function deleteAdminUser(id: string) {
  await api.delete(`/admin/users/${id}`);
}

export async function listAdminOpportunities(params: {
  page?: number;
  q?: string;
  status?: "ACTIVE" | "CLOSED";
}): Promise<AdminListResponse<AdminOpportunity>> {
  const response = await api.get<AdminListResponse<AdminOpportunity>>(
    `/admin/opportunities${buildQuery(params)}`,
  );
  return response.data;
}

export async function updateAdminOpportunityStatus(
  id: string,
  status: "ACTIVE" | "CLOSED",
) {
  await api.patch(`/admin/opportunities/${id}/status`, { status });
}

export async function deleteAdminOpportunity(id: string) {
  await api.delete(`/admin/opportunities/${id}`);
}

export async function listAdminSettings(): Promise<AdminSetting[]> {
  const response = await api.get<ApiResponse<AdminSetting[]>>(
    "/admin/settings",
  );
  return response.data.data;
}

export async function updateAdminSetting(key: AdminSetting["key"], value: string) {
  await api.put("/admin/settings", { key, value });
}
