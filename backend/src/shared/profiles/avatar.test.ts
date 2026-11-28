import { describe, expect, it } from 'vitest';

import { isValidAvatarUrl } from './avatar.js';

describe('isValidAvatarUrl', () => {
  it('aceita URLs http(s) absolutas', () => {
    expect(isValidAvatarUrl('https://cdn.exemplo.com/avatar.png')).toBe(true);
    expect(isValidAvatarUrl('http://localhost:3000/foto.jpg')).toBe(true);
  });

  it('rejeita esquemas não seguros e valores relativos', () => {
    expect(isValidAvatarUrl('javascript:alert(1)')).toBe(false);
    expect(isValidAvatarUrl('data:image/png;base64,abc')).toBe(false);
    expect(isValidAvatarUrl('/avatar.png')).toBe(false);
    expect(isValidAvatarUrl('')).toBe(false);
  });
});
