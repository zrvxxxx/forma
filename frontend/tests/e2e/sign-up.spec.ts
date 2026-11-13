import { test, expect } from '@playwright/test'

test('sign up page renders and submits successfully', async ({ page }) => {
  await page.route('**/api/v1/auth/register', async (route) => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({ success: true, data: { name: 'TestUser' } }),
    })
  })

  await page.goto('/sign-up')

  await expect(page.getByRole('heading', { level: 1, name: 'Sign up' })).toBeVisible()
  await expect(page.getByRole('button', { name: 'Sign up' })).toBeVisible()
  await expect(page.getByRole('link', { name: /Have account\? Sign in/i })).toBeVisible()

  await page.getByPlaceholder('e.g. egor').fill('TestUser')
  await page.getByPlaceholder('e.g. 1qaz2wsx').fill('secret123')
  await page.getByPlaceholder('Repeat your password').fill('secret123')

  await page.getByRole('button', { name: 'Sign up' }).click()

  await expect(page).toHaveURL('/')
})

test('sign up page rejects mismatched passwords', async ({ page }) => {
  await page.goto('/sign-up')

  await page.getByPlaceholder('e.g. egor').fill('TestUser')
  await page.getByPlaceholder('e.g. 1qaz2wsx').fill('secret123')
  await page.getByPlaceholder('Repeat your password').fill('different')

  await page.getByRole('button', { name: 'Sign up' }).click()

  await expect(page).toHaveURL('/sign-up')
})

test('sign up page navigates to sign in', async ({ page }) => {
  await page.goto('/sign-up')

  await page.getByRole('link', { name: /Have account\? Sign in/i }).click()

  await expect(page).toHaveURL('/sign-in')
  await expect(page.getByRole('heading', { level: 1, name: 'Sign in' })).toBeVisible()
})
