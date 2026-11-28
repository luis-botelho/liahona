import type { OpportunityType } from '../../generated/prisma/client.js';

/**
 * Recrutadores publicam vagas e serviços; trabalhadores publicam apenas
 * serviços que eles próprios oferecem.
 */
export function canPublishType(
  role: string,
  type: OpportunityType,
): boolean {
  if (role === 'RECRUITER') return true;
  return role === 'WORKER' && type === 'SERVICE';
}
