import { test, expect } from '@playwright/test'

test('workout create page adds exercise and set', async ({ page }) => {
  await page.goto('/workouts/new')

  await expect(page.getByRole('heading', { level: 1, name: 'New Workout' })).toBeVisible()
  await expect(page.getByRole('button', { name: 'Add exercise' })).toBeVisible()

  await page.getByRole('button', { name: 'Add exercise' }).click()

  const dialog = page.getByRole('dialog')
  await expect(dialog).toBeVisible()

  await page.getByPlaceholder('e.g. Pull Ups').fill('Bench Press')
  await dialog.getByRole('button', { name: 'Add exercise' }).click()

  await expect(dialog).not.toBeVisible()
  await expect(page.getByRole('heading', { level: 2, name: 'Bench Press' })).toBeVisible()
  await expect(page.getByRole('button', { name: 'Add Set' })).toBeVisible()

  await page.getByRole('button', { name: 'Add Set' }).click()

  const setInputs = page.locator('input[placeholder="reps!weight"]')
  await expect(setInputs).toHaveCount(2)

  await setInputs.first().fill('10!60')

  await page.getByRole('button', { name: 'Confirm set' }).nth(1).click()

  await expect(page.getByText('repetitions')).toBeVisible()
  await expect(page.getByText('kg')).toBeVisible()
  await expect(page.getByRole('button', { name: 'Edit set' })).toBeVisible()
})
