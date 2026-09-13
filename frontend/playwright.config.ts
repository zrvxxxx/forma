import { defineConfig } from '@playwright/test'
import dotenv from 'dotenv'

dotenv.config({ path: '../.env.test' })

const FRONTEND_URL = process.env.FRONTEND_URL

if (!FRONTEND_URL) {
  throw new Error('FRONTEND_URL is not defined')
}

export default defineConfig({
  testDir: './tests/e2e',

  use: {
    baseURL: FRONTEND_URL,
    headless: true,
  },

  webServer: {
    command: 'pnpm dev',
    url: FRONTEND_URL,
    reuseExistingServer: !process.env.CI,
  },
})