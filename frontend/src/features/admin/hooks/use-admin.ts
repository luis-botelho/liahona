import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { UserRole } from "@/contexts/auth";

import {
  deleteAdminOpportunity,
  deleteAdminUser,
  getAdminMetrics,
  getAdminOverview,
  listAdminOpportunities,
  listAdminSettings,
  listAdminUsers,
  updateAdminOpportunityStatus,
  updateAdminSetting,
  updateAdminUserRole,
} from "../services/admin.service";

export const adminQueryKeys = {
  all: ["admin"] as const,
  overview: ["admin", "overview"] as const,
  metrics: ["admin", "metrics"] as const,
  users: ["admin", "users"] as const,
  opportunities: ["admin", "opportunities"] as const,
  settings: ["admin", "settings"] as const,
};

export function useAdminOverviewQuery() {
  return useQuery({
    queryKey: adminQueryKeys.overview,
    queryFn: getAdminOverview,
  });
}

export function useAdminMetricsQuery() {
  return useQuery({
    queryKey: adminQueryKeys.metrics,
    queryFn: getAdminMetrics,
    refetchInterval: 60_000,
  });
}

export function useAdminUsersQuery(page: number, q: string, role?: UserRole) {
  return useQuery({
    queryKey: [...adminQueryKeys.users, page, q, role],
    queryFn: () => listAdminUsers({ page, q, role }),
  });
}

export function useAdminOpportunitiesQuery(
  page: number,
  q: string,
  status?: "ACTIVE" | "CLOSED",
) {
  return useQuery({
    queryKey: [...adminQueryKeys.opportunities, page, q, status],
    queryFn: () => listAdminOpportunities({ page, q, status }),
  });
}

export function useAdminSettingsQuery() {
  return useQuery({
    queryKey: adminQueryKeys.settings,
    queryFn: listAdminSettings,
  });
}

function useAdminInvalidator() {
  const queryClient = useQueryClient();

  return () => {
    void queryClient.invalidateQueries({ queryKey: adminQueryKeys.all });
    void queryClient.invalidateQueries({ queryKey: ["opportunity"] });
    void queryClient.invalidateQueries({ queryKey: ["search"] });
  };
}

export function useUpdateAdminUserRoleMutation() {
  const invalidate = useAdminInvalidator();

  return useMutation({
    mutationFn: ({ id, role }: { id: string; role: UserRole }) =>
      updateAdminUserRole(id, role),
    onSuccess: invalidate,
  });
}

export function useDeleteAdminUserMutation() {
  const invalidate = useAdminInvalidator();

  return useMutation({
    mutationFn: (id: string) => deleteAdminUser(id),
    onSuccess: invalidate,
  });
}

export function useUpdateAdminOpportunityStatusMutation() {
  const invalidate = useAdminInvalidator();

  return useMutation({
    mutationFn: ({
      id,
      status,
    }: {
      id: string;
      status: "ACTIVE" | "CLOSED";
    }) => updateAdminOpportunityStatus(id, status),
    onSuccess: invalidate,
  });
}

export function useDeleteAdminOpportunityMutation() {
  const invalidate = useAdminInvalidator();

  return useMutation({
    mutationFn: (id: string) => deleteAdminOpportunity(id),
    onSuccess: invalidate,
  });
}

export function useUpdateAdminSettingMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      key,
      value,
    }: {
      key: "platformName" | "supportEmail" | "maintenanceMode";
      value: string;
    }) => updateAdminSetting(key, value),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: adminQueryKeys.settings });
    },
  });
}
