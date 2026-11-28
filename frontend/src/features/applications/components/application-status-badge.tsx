import { cn } from "@/lib/utils";

import {
  APPLICATION_STATUS_LABELS,
  type ApplicationStatus,
} from "../types/application";

const STATUS_CLASSES: Record<ApplicationStatus, string> = {
  APPLIED: "status-enviada",
  REVIEWING: "status-em-análise",
  INTERVIEW: "status-em-análise",
  APPROVED: "status-visualizada",
  REJECTED: "",
  WITHDRAWN: "",
};

const STATUS_DOT_COLORS: Partial<Record<ApplicationStatus, string>> = {
  REJECTED: "#b05b52",
  WITHDRAWN: "#a5aaa2",
};

interface ApplicationStatusBadgeProps {
  status: ApplicationStatus;
  className?: string;
}

export function ApplicationStatusBadge({
  status,
  className,
}: ApplicationStatusBadgeProps) {
  return (
    <span
      className={cn("application-status", STATUS_CLASSES[status], className)}
    >
      <i
        aria-hidden="true"
        style={
          STATUS_DOT_COLORS[status]
            ? { background: STATUS_DOT_COLORS[status] }
            : undefined
        }
      />
      {APPLICATION_STATUS_LABELS[status]}
    </span>
  );
}
