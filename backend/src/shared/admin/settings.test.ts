import { describe, expect, it } from 'vitest';

import { isAdminSettingKey, isValidSettingValue } from './settings.js';

describe('admin settings', () => {
  it('reconhece apenas chaves permitidas', () => {
    expect(isAdminSettingKey('platformName')).toBe(true);
    expect(isAdminSettingKey('maintenanceMode')).toBe(true);
    expect(isAdminSettingKey('dropDatabase')).toBe(false);
  });

  it('valida o formato de cada configuração', () => {
    expect(isValidSettingValue('maintenanceMode', 'true')).toBe(true);
    expect(isValidSettingValue('maintenanceMode', 'yes')).toBe(false);
    expect(isValidSettingValue('supportEmail', 'contato@lia.org.br')).toBe(true);
    expect(isValidSettingValue('supportEmail', 'invalido')).toBe(false);
    expect(isValidSettingValue('platformName', 'LIA')).toBe(true);
  });
});
