import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import {
  deleteNotification,
  getNotificationPreferences,
  getUnreadCount,
  listNotifications,
  markAllNotificationsRead,
  markNotificationRead,
  updateNotificationPreferences,
} from "../services/notifications.service";
import type { NotificationPreferences } from "../types/notification";

export const notificationsQueryKey = ["notifications"] as const;
export const unreadCountQueryKey = ["notifications", "unread-count"] as const;
export const notificationPreferencesQueryKey = [
  "notifications",
  "preferences",
] as const;

export function useNotificationsQuery(page: number) {
  return useQuery({
    queryKey: [...notificationsQueryKey, page],
    queryFn: () => listNotifications(page),
  });
}

export function useUnreadCountQuery(enabled: boolean) {
  return useQuery({
    queryKey: unreadCountQueryKey,
    queryFn: getUnreadCount,
    enabled,
    refetchInterval: 60_000,
  });
}

export function useNotificationPreferencesQuery(enabled: boolean) {
  return useQuery({
    queryKey: notificationPreferencesQueryKey,
    queryFn: getNotificationPreferences,
    enabled,
  });
}

function useInvalidators() {
  const queryClient = useQueryClient();

  return () => {
    void queryClient.invalidateQueries({ queryKey: notificationsQueryKey });
    void queryClient.invalidateQueries({ queryKey: unreadCountQueryKey });
  };
}

export function useMarkNotificationReadMutation() {
  const invalidate = useInvalidators();

  return useMutation({
    mutationFn: (id: string) => markNotificationRead(id),
    onSuccess: invalidate,
  });
}

export function useMarkAllNotificationsReadMutation() {
  const invalidate = useInvalidators();

  return useMutation({
    mutationFn: markAllNotificationsRead,
    onSuccess: invalidate,
  });
}

export function useDeleteNotificationMutation() {
  const invalidate = useInvalidators();

  return useMutation({
    mutationFn: (id: string) => deleteNotification(id),
    onSuccess: invalidate,
  });
}

export function useUpdateNotificationPreferencesMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (preferences: NotificationPreferences) =>
      updateNotificationPreferences(preferences),
    onSuccess: (preferences) => {
      queryClient.setQueryData(notificationPreferencesQueryKey, preferences);
    },
  });
}
