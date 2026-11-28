import { toast } from "sonner";

import { useUpdateApplicationStatusMutation } from "../hooks/use-applications";
import {
  APPLICATION_STATUS_LABELS,
  RECRUITER_TRANSITIONS,
  type ApplicationStatus,
} from "../types/application";

interface ApplicationStatusControlProps {
  applicationId: string;
  currentStatus: ApplicationStatus;
  workerName?: string;
}

export function ApplicationStatusControl({
  applicationId,
  currentStatus,
  workerName,
}: ApplicationStatusControlProps) {
  const mutation = useUpdateApplicationStatusMutation();
  const options = RECRUITER_TRANSITIONS[currentStatus];

  async function handleChange(status: ApplicationStatus) {
    try {
      await mutation.mutateAsync({ id: applicationId, status });
      toast.success(
        `Candidatura movida para "${APPLICATION_STATUS_LABELS[status]}".`,
      );
    } catch {
      toast.error("Não foi possível atualizar o status. Tente novamente.");
    }
  }

  if (options.length === 0) {
    return (
      <span className="text-sm text-muted-foreground">
        Status: {APPLICATION_STATUS_LABELS[currentStatus]}
      </span>
    );
  }

  return (
    <div className="flex items-center gap-2">
      <select
        value={currentStatus}
        aria-label={
          workerName
            ? `Status da candidatura de ${workerName}`
            : "Status da candidatura"
        }
        disabled={mutation.isPending}
        onChange={(event) => handleChange(event.target.value as ApplicationStatus)}
        className="rounded-xl border border-input bg-input/30 px-3 py-2 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:opacity-60"
      >
        <option value={currentStatus}>
          {APPLICATION_STATUS_LABELS[currentStatus]}
        </option>
        {options.map((status) => (
          <option key={status} value={status}>
            {APPLICATION_STATUS_LABELS[status]}
          </option>
        ))}
      </select>
    </div>
  );
}
