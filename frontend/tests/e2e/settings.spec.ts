import { expect, test } from '@playwright/test'

import { login, mockLogin } from './support'

test('shows the current user name in the profile after login', async ({ page }) => {
  await mockLogin(page)

  await login(page)
  await page.getByRole('link', { name: /SETTINGS/i }).click()

  await expect(page).toHaveURL('/settings')
  await expect(page.getByRole('heading', { name: 'Profile' })).toBeVisible()
  await expect(page.getByText('TestUser')).toBeVisible()
})

test('switches the theme and persists it after reload', async ({ page }) => {
  await page.goto('/settings')

  const html = page.locator('html')

  await expect(html).toHaveAttribute('data-theme', 'dark')

  await page.getByRole('button', { name: 'Light' }).click()

  await expect(html).toHaveAttribute('data-theme', 'light')

  await page.reload()

  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light')
})

test('switches the locale and persists it after reload', async ({ page }) => {
  await page.goto('/settings')

  await expect(page.getByRole('heading', { name: 'Settings' })).toBeVisible()

  const select = page.getByRole('combobox')
  await select.selectOption('en')
  await select.selectOption('ru')

  await page.waitForFunction(() => document.cookie.includes('NEXT_LOCALE=ru'))

  await page.reload()

  await expect(page.getByRole('heading', { name: 'Настройки' })).toBeVisible()
})
