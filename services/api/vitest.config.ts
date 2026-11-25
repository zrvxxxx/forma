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
    include: ['**/*.spec.ts'],
    exclude: ['test/integration/**'],
  },
  resolve: {
    alias: {
      '#cursor': path.resolve(root, './src/common/cursor'),
      '#exceptions': path.resolve(root, './src/common/exceptions'),
      '#guards': path.resolve(root, './src/common/guards'),
      '#pipes': path.resolve(root, './src/common/pipes'),
      '#database': path.resolve(root, './src/core/database'),
      '#decorators': path.resolve(root, './src/common/decorators'),
      '#': path.resolve(root, './src'),
    },
  },
})
