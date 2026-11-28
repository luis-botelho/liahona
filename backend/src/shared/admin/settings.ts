export const ADMIN_SETTING_KEYS = [
  'platformName',
  'supportEmail',
  'maintenanceMode',
] as const;

export type AdminSettingKey = (typeof ADMIN_SETTING_KEYS)[number];

export const DEFAULT_ADMIN_SETTINGS: Record<AdminSettingKey, string> = {
  platformName: 'LIA',
  supportEmail: 'contato@lia.org.br',
  maintenanceMode: 'false',
};

export function isAdminSettingKey(key: string): key is AdminSettingKey {
  return (ADMIN_SETTING_KEYS as readonly string[]).includes(key);
}

export function isValidSettingValue(key: AdminSettingKey, value: string): boolean {
  const normalized = value.trim();

  if (!normalized || normalized.length > 200) return false;

  if (key === 'maintenanceMode') {
    return normalized === 'true' || normalized === 'false';
  }

  if (key === 'supportEmail') {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalized);
  }

  return normalized.length >= 2;
}
