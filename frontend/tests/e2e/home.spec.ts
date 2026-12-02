import { expect, test } from '@playwright/test'

test('home page renders navigation', async ({ page }) => {
  await page.goto('/')

  await expect(page.getByRole('link', { name: /NEW WORKOUT/i })).toBeVisible()
  await expect(page.getByRole('link', { name: /HISTORY/i })).toBeVisible()
  await expect(page.getByRole('link', { name: /SETTINGS/i })).toBeVisible()
})

test('home page navigates to sign in when not authenticated', async ({ page }) => {
  await page.goto('/')

  await page.getByRole('link', { name: /NEW WORKOUT/i }).click()

  await expect(page).toHaveURL(/sign-in/)
})

test('home page navigates to workout history', async ({ page }) => {
  await page.goto('/')

  await page.getByRole('link', { name: /HISTORY/i }).click()

  await expect(page).toHaveURL(/sign-in/)
})

test('home page navigates to settings through sign in', async ({ page }) => {
  await page.goto('/')

  await page.getByRole('link', { name: /SETTINGS/i }).click()

  await expect(page).toHaveURL(/sign-in\?redirectTo=%2Fsettings/)
})

test('unknown route renders the not found page and links home', async ({ page }) => {
  await page.goto('/unknown-route')

  await expect(page.getByText('404')).toBeVisible()
  await expect(page.getByText('Страница не найдена')).toBeVisible()

  await page.getByRole('link', { name: 'Вернуться на главную' }).click()

  await expect(page).toHaveURL('/')
})
