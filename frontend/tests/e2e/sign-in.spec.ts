import { test, expect } from '@playwright/test'

test('sign in page renders and submits successfully', async ({ page }) => {
  await page.route('**/api/v1/auth/login', async (route) => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({ success: true, data: { name: 'Test User' } }),
    })
  })

  await page.goto('/sign-in')

  await expect(page.getByRole('heading', { level: 1, name: 'Sign in' })).toBeVisible()
  await expect(page.getByRole('button', { name: 'Sign in' })).toBeVisible()
  await expect(page.getByRole('link', { name: /No account\? Sign up/i })).toBeVisible()

  await page.getByPlaceholder('e.g. egor').fill('egor')
  await page.getByPlaceholder('e.g. 1qaz2wsx').fill('1qaz2wsx')

  await page.getByRole('button', { name: 'Sign in' }).click()

  await expect(page).toHaveURL('/')
  await expect(page.getByRole('link', { name: /NEW WORKOUT/i })).toBeVisible()
})

test('sign in page shows error on invalid credentials', async ({ page }) => {
  await page.route('**/api/v1/auth/login', async (route) => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({ success: false, error: 'неверный логин или пароль' }),
    })
  })

  await page.goto('/sign-in')

  await page.getByPlaceholder('e.g. egor').fill('wrong')
  await page.getByPlaceholder('e.g. 1qaz2wsx').fill('wrong')
  await page.getByRole('button', { name: 'Sign in' }).click()

  await expect(page).toHaveURL('/sign-in')
})

test('sign in page navigates to sign up', async ({ page }) => {
  await page.goto('/sign-in')

  await page.getByRole('link', { name: /No account\? Sign up/i }).click()

  await expect(page).toHaveURL('/sign-up')
  await expect(page.getByRole('heading', { level: 1, name: 'Sign up' })).toBeVisible()
})
