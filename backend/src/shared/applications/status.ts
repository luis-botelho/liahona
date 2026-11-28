export const APPLICATION_STATUSES = [
  'APPLIED',
  'REVIEWING',
  'INTERVIEW',
  'APPROVED',
  'REJECTED',
  'WITHDRAWN',
] as const;

export type ApplicationStatus = (typeof APPLICATION_STATUSES)[number];

export const RECRUITER_SETTABLE_STATUSES: readonly ApplicationStatus[] = [
  'REVIEWING',
  'INTERVIEW',
  'APPROVED',
  'REJECTED',
];

export const WORKER_SETTABLE_STATUSES: readonly ApplicationStatus[] = [
  'WITHDRAWN',
];

export function isApplicationStatus(value: string): value is ApplicationStatus {
  return (APPLICATION_STATUSES as readonly string[]).includes(value);
}

export function canRecruiterSetStatus(status: string): boolean {
  return (RECRUITER_SETTABLE_STATUSES as readonly string[]).includes(status);
}

export function canWorkerSetStatus(status: string): boolean {
  return (WORKER_SETTABLE_STATUSES as readonly string[]).includes(status);
}

export function isTerminalStatus(status: ApplicationStatus): boolean {
  return status === 'APPROVED' || status === 'REJECTED' || status === 'WITHDRAWN';
}

/** Transições permitidas ao recrutador, do estado atual para o novo estado. */
export const RECRUITER_TRANSITIONS: Readonly<
  Record<ApplicationStatus, readonly ApplicationStatus[]>
> = {
  APPLIED: ['REVIEWING', 'REJECTED'],
  REVIEWING: ['INTERVIEW', 'APPROVED', 'REJECTED'],
  INTERVIEW: ['APPROVED', 'REJECTED'],
  APPROVED: [],
  REJECTED: [],
  WITHDRAWN: [],
};

export function canRecruiterTransition(
  from: ApplicationStatus,
  to: ApplicationStatus,
): boolean {
  return (RECRUITER_TRANSITIONS[from] as readonly string[]).includes(to);
}