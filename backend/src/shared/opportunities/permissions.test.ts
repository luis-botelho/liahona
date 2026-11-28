import { describe, expect, it } from 'vitest';

import { canPublishType } from './permissions.js';

describe('canPublishType', () => {
  it('permite que recrutadores publiquem vagas e serviços', () => {
    expect(canPublishType('RECRUITER', 'JOB')).toBe(true);
    expect(canPublishType('RECRUITER', 'SERVICE')).toBe(true);
  });

  it('permite que trabalhadores publiquem apenas serviços', () => {
    expect(canPublishType('WORKER', 'SERVICE')).toBe(true);
    expect(canPublishType('WORKER', 'JOB')).toBe(false);
  });

  it('nega para papéis desconhecidos', () => {
    expect(canPublishType('ADMIN', 'JOB')).toBe(false);
  });
});
