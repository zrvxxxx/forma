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
    pool: 'forks',
    fileParallelism: false,
  },
  resolve: {
    alias: {
      '#cursor': path.resolve(root, './src/common/cursor'),
      '#database': path.resolve(root, './src/core/database'),
      '#decorators': path.resolve(root, './src/common/decorators'),
      '#exceptions': path.resolve(root, './src/common/exceptions'),
      '#guards': path.resolve(root, './src/common/guards'),
      '#pipes': path.resolve(root, './src/common/pipes'),
    },
  },
})
