import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    // O `tsc` gera *.test.js em dist/: sem este filtro o Vitest 5 executa
    // cada teste duas vezes (código-fonte + build).
    include: ['src/**/*.test.ts'],
  },
});
