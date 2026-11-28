import type { UserRole } from "@/contexts/auth";

export interface AdminOverview {
  users: number;
  opportunities: number;
  activeOpportunities: number;
  applications: number;
  reviews: number;
}

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  createdAt: string;
  _count: {
    opportunities: number;
    applications: number;
    reviewsReceived: number;
  };
}

export interface AdminOpportunity {
  id: string;
  title: string;
  type: "JOB" | "SERVICE";
  status: "ACTIVE" | "CLOSED";
  category: string | null;
  createdAt: string;
  author: { id: string; name: string };
  _count: { applications: number };
}

export interface AdminSetting {
  key: "platformName" | "supportEmail" | "maintenanceMode";
  value: string;
  updatedAt: string | null;
}

export interface AdminListResponse<T> {
  data: T[];
  meta: {
    page: number;
    pageSize: number;
    total: number;
    totalPages: number;
  };
}
