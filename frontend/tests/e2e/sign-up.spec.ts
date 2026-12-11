import { expect, test } from '@playwright/test'

import { mockRegister, TEST_USER } from './support'

test('sign up page renders and submits successfully', async ({ page }) => {
  await mockRegister(page)

  await page.goto('/sign-up')

  await expect(page.getByRole('heading', { level: 1, name: 'Sign up' })).toBeVisible()
  await expect(page.getByRole('button', { name: 'Sign up' })).toBeVisible()
  await expect(page.getByRole('link', { name: /Have account\? Sign in/i })).toBeVisible()

  await page.getByPlaceholder('e.g. egor').fill(TEST_USER.name)
  await page.getByPlaceholder('e.g. 1qaz2wsx').fill(TEST_USER.password)
  await page.getByPlaceholder('Repeat your password').fill(TEST_USER.password)

  await page.getByRole('button', { name: 'Sign up' }).click()

  await expect(page).toHaveURL('/')
})

test('sign up page rejects a short name', async ({ page }) => {
  let requests = 0

  await page.route('**/api/v1/auth/register', async (route) => {
    requests += 1
    await route.fulfill({
      status: 201,
      contentType: 'application/json',
      body: JSON.stringify({ success: true }),
    })
  })

  await page.goto('/sign-up')
  await page.getByPlaceholder('e.g. egor').fill('Al')
  await page.getByPlaceholder('e.g. 1qaz2wsx').fill(TEST_USER.password)
  await page.getByPlaceholder('Repeat your password').fill(TEST_USER.password)
  await page.getByRole('button', { name: 'Sign up' }).click()

  await expect(page.getByText('Name must be at least 3 characters long')).toBeVisible()
  expect(requests).toBe(0)
})

test('sign up page rejects a short password', async ({ page }) => {
  let requests = 0

  await page.route('**/api/v1/auth/register', async (route) => {
    requests += 1
    await route.fulfill({
      status: 201,
      contentType: 'application/json',
      body: JSON.stringify({ success: true }),
    })
  })

  await page.goto('/sign-up')
  await page.getByPlaceholder('e.g. egor').fill(TEST_USER.name)
  await page.getByPlaceholder('e.g. 1qaz2wsx').fill('short')
  await page.getByPlaceholder('Repeat your password').fill('short')
  await page.getByRole('button', { name: 'Sign up' }).click()

  await expect(page.getByText('Password must be at least 8 characters long')).toBeVisible()
  expect(requests).toBe(0)
})

test('sign up page rejects mismatched passwords', async ({ page }) => {
  let requests = 0

  await page.route('**/api/v1/auth/register', async (route) => {
    requests += 1
    await route.fulfill({
      status: 201,
      contentType: 'application/json',
      body: JSON.stringify({ success: true }),
    })
  })

  await page.goto('/sign-up')
  await page.getByPlaceholder('e.g. egor').fill(TEST_USER.name)
  await page.getByPlaceholder('e.g. 1qaz2wsx').fill(TEST_USER.password)
  await page.getByPlaceholder('Repeat your password').fill('different')
  await page.getByRole('button', { name: 'Sign up' }).click()

  await expect(page.getByText('Passwords do not match')).toBeVisible()
  expect(requests).toBe(0)
})

test('sign up page shows a server error', async ({ page }) => {
  await mockRegister(page, {
    status: 409,
    body: { success: false, message: 'user with this name already exists' },
  })

  await page.goto('/sign-up')
  await page.getByPlaceholder('e.g. egor').fill(TEST_USER.name)
  await page.getByPlaceholder('e.g. 1qaz2wsx').fill(TEST_USER.password)
  await page.getByPlaceholder('Repeat your password').fill(TEST_USER.password)
  await page.getByRole('button', { name: 'Sign up' }).click()

  await expect(page).toHaveURL('/sign-up')
  await expect(page.getByText('The server is not responding. Please try again.')).toBeVisible()
})

test('sign up page navigates to sign in', async ({ page }) => {
  await page.goto('/sign-up')

  await page.getByRole('link', { name: /Have account\? Sign in/i }).click()

  await expect(page).toHaveURL('/sign-in')
  await expect(page.getByRole('heading', { level: 1, name: 'Sign in' })).toBeVisible()
})
