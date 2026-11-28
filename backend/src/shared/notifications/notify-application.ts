import { notify } from './notify.js';
import { APPLICATION_STATUS_LABELS } from '../applications/status-labels.js';
import type { ApplicationStatus } from '../applications/status.js';

interface NewApplicationInput {
  authorId: string;
  workerName: string;
  opportunityTitle: string;
}

export async function notifyApplicationCreated({
  authorId,
  workerName,
  opportunityTitle,
}: NewApplicationInput) {
  return notify({
    userId: authorId,
    type: 'APPLICATION_STATUS',
    title: 'Novo interessado na sua oportunidade',
    body: `${workerName} demonstrou interesse em "${opportunityTitle}".`,
  });
}

interface StatusChangeInput {
  workerId: string;
  opportunityTitle: string;
  status: ApplicationStatus;
}

export async function notifyApplicationStatusChanged({
  workerId,
  opportunityTitle,
  status,
}: StatusChangeInput) {
  const label = APPLICATION_STATUS_LABELS[status] ?? status;

  return notify({
    userId: workerId,
    type: 'APPLICATION_STATUS',
    title: `Candidatura atualizada: ${label}`,
    body: `Sua candidatura em "${opportunityTitle}" foi movida para ${label}.`,
  });
}
