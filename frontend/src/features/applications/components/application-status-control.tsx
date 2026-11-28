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
  const label = workerName
    ? `Status da candidatura de ${workerName}`
    : "Status da candidatura";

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
      <span className="application-status">
        Status: {APPLICATION_STATUS_LABELS[currentStatus]}
      </span>
    );
  }

  return (
    <label className="field">
      <span className="sr-only">{label}</span>
      <select
        aria-label={label}
        disabled={mutation.isPending}
        onChange={(event) => handleChange(event.target.value as ApplicationStatus)}
        value={currentStatus}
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
      <span className="sr-only" role="status" aria-live="polite">
        {mutation.isPending ? "Atualizando status..." : ""}
      </span>
    </label>
  );
}
