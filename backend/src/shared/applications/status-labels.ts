import type { ApplicationStatus } from './status.js';

export const APPLICATION_STATUS_LABELS: Record<ApplicationStatus, string> = {
  APPLIED: 'Candidatado',
  REVIEWING: 'Em análise',
  INTERVIEW: 'Entrevista',
  APPROVED: 'Aprovado',
  REJECTED: 'Recusado',
  WITHDRAWN: 'Retirado',
};
