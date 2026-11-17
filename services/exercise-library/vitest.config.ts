import { defineConfig } from 'vitest/config';

export default defineConfig({
  resolve: { tsconfigPaths: true },
  test: {
    globals: true,
    setupFiles: './test/setup.ts',
    root: './',
    include: ['**/*.spec.ts'],
    exclude: ['test/integration/**'],
  },
});
