export type NotificationType =
  | "REVIEW_RECEIVED"
  | "APPLICATION_STATUS"
  | "NEW_OPPORTUNITY"
  | "SYSTEM";

export interface Notification {
  id: string;
  type: NotificationType;
  title: string;
  body: string;
  readAt: string | null;
  createdAt: string;
}

export interface NotificationListResponse {
  data: Notification[];
  meta: {
    page: number;
    pageSize: number;
    total: number;
    totalPages: number;
    unread: number;
  };
}

export interface NotificationPreferences {
  notifyByEmail: boolean;
  notifyByWhatsapp: boolean;
}
