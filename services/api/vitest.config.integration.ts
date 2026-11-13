import path from 'node:path'

import { defineConfig } from 'vitest/config'

const root = path.resolve(__dirname)

export default defineConfig({
  test: {
    globals: true,
    root: './',
    include: ['tests/integration/**/*.spec.ts'],
  },
  resolve: {
    alias: {
      '#cursor': path.resolve(root, './src/common/cursor'),
      '#guards': path.resolve(root, './src/common/guards'),
      '#pipes': path.resolve(root, './src/common/pipes'),
    },
  },
})
