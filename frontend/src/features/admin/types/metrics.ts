export interface MonthlyPoint {
  label: string;
  count: number;
}

export interface AdminMetrics {
  generatedAt: string;
  users: {
    total: number;
    workers: number;
    recruiters: number;
    admins: number;
    newLast30Days: number;
  };
  opportunities: {
    total: number;
    active: number;
    closed: number;
    jobs: number;
    services: number;
    newLast30Days: number;
  };
  applications: {
    total: number;
    byStatus: Record<
      "APPLIED" | "REVIEWING" | "INTERVIEW" | "APPROVED" | "REJECTED" | "WITHDRAWN",
      number
    >;
    approvalRate: number;
    newLast30Days: number;
  };
  reviews: {
    total: number;
    average: number;
    newLast30Days: number;
  };
  notifications: {
    total: number;
    unread: number;
  };
  growth: {
    users: MonthlyPoint[];
    opportunities: MonthlyPoint[];
    applications: MonthlyPoint[];
  };
}
