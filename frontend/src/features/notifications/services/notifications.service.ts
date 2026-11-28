import { api } from "@/services/api";

import type {
  NotificationListResponse,
  NotificationPreferences,
} from "../types/notification";

interface ApiResponse<T> {
  success: true;
  data: T;
}

export async function listNotifications(page = 1) {
  const response = await api.get<NotificationListResponse>(
    `/notifications?page=${page}`,
  );
  return response.data;
}

export async function getUnreadCount() {
  const response = await api.get<ApiResponse<{ count: number }>>(
    "/notifications/unread-count",
  );
  return response.data.data.count;
}

export async function markNotificationRead(id: string) {
  await api.patch(`/notifications/${id}/read`);
}

export async function markAllNotificationsRead() {
  await api.patch("/notifications/read-all");
}

export async function deleteNotification(id: string) {
  await api.delete(`/notifications/${id}`);
}

export async function getNotificationPreferences() {
  const response = await api.get<ApiResponse<NotificationPreferences>>(
    "/account/notification-preferences",
  );
  return response.data.data;
}

export async function updateNotificationPreferences(
  preferences: NotificationPreferences,
) {
  const response = await api.put<ApiResponse<NotificationPreferences>>(
    "/account/notification-preferences",
    preferences,
  );
  return response.data.data;
}
