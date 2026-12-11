import { expect, test } from '@playwright/test'

import { login, mockLogin, TEST_USER } from './support'

test('sign in page renders and submits successfully', async ({ page }) => {
  await mockLogin(page)

  await page.goto('/sign-in')

  await expect(page.getByRole('heading', { level: 1, name: 'Sign in' })).toBeVisible()
  await expect(page.getByRole('button', { name: 'Sign in' })).toBeVisible()
  await expect(page.getByRole('link', { name: /No account\? Sign up/i })).toBeVisible()

  await login(page)

  await expect(page.getByRole('link', { name: /NEW WORKOUT/i })).toBeVisible()
})

test('sign in page honors the redirectTo query parameter', async ({ page }) => {
  await mockLogin(page)

  await page.goto('/sign-in?redirectTo=%2Fsettings')
  await page.getByPlaceholder('e.g. egor').fill(TEST_USER.name)
  await page.getByPlaceholder('e.g. 1qaz2wsx').fill(TEST_USER.password)
  await page.getByRole('button', { name: 'Sign in' }).click()

  await expect(page).toHaveURL('/settings')
  await expect(page.getByRole('heading', { name: 'Settings' })).toBeVisible()
})

test('sign in page validates empty fields without sending a request', async ({ page }) => {
  let requests = 0

  await page.route('**/api/v1/auth/login', async (route) => {
    requests += 1
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({ success: true }),
    })
  })

  await page.goto('/sign-in')
  await page.getByRole('button', { name: 'Sign in' }).click()

  await expect(page.getByText('Enter login')).toBeVisible()
  await expect(page.getByText('Enter password')).toBeVisible()
  expect(requests).toBe(0)
})

test('sign in page shows a server error and clears it on change', async ({ page }) => {
  await mockLogin(page, {
    status: 401,
    body: { success: false, message: 'invalid login or password' },
  })

  await page.goto('/sign-in')
  await page.getByPlaceholder('e.g. egor').fill('wrong')
  await page.getByPlaceholder('e.g. 1qaz2wsx').fill('wrong')
  await page.getByRole('button', { name: 'Sign in' }).click()

  const error = page.getByText('The server is not responding. Please try again.')
  await expect(page).toHaveURL('/sign-in')
  await expect(error).toBeVisible()

  await page.getByPlaceholder('e.g. egor').fill('wrong-user')

  await expect(error).not.toBeVisible()
})

test('sign in page navigates to sign up', async ({ page }) => {
  await page.goto('/sign-in')

  await page.getByRole('link', { name: /No account\? Sign up/i }).click()

  await expect(page).toHaveURL('/sign-up')
  await expect(page.getByRole('heading', { level: 1, name: 'Sign up' })).toBeVisible()
})
