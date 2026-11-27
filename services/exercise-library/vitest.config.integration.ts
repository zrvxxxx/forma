import path from 'node:path'

import tsconfigPaths from 'vite-tsconfig-paths'
import { defineConfig } from 'vitest/config'

const root = path.resolve(__dirname)


export default defineConfig({
  plugins: [tsconfigPaths()],
  test: {
    globals: true,
    setupFiles: './test/setup.ts',
    root: './',
    include: ['test/integration/**/*.spec.ts'],
  },
  resolve: {
    tsconfigPaths: true,
    alias: {
      '#exceptions': path.resolve(root, './src/common/exceptions'),
      '#pipes': path.resolve(root, './src/common/pipes'),
      '#database': path.resolve(root, './src/core/database'),
      '#': path.resolve(root, './src'),
    },
  },
});
