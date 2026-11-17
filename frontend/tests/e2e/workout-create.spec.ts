import { test, expect } from '@playwright/test'

test('workout create page adds exercise and set', async ({ page }) => {
  await page.goto('/workouts/new')

  await expect(page.getByRole('heading', { level: 1, name: 'New Workout' })).toBeVisible()
  await expect(page.getByRole('button', { name: 'Add exercise' })).toBeVisible()

  await page.getByRole('button', { name: 'Add exercise' }).click()

  const dialog = page.getByRole('dialog')
  await expect(dialog).toBeVisible()

  await page.getByRole('combobox').selectOption({ label: 'Wide pull-up' })
  await dialog.getByRole('button', { name: 'Add exercise' }).click()

  await expect(dialog).not.toBeVisible()
  await expect(page.getByRole('heading', { level: 2, name: 'Wide pull-up' })).toBeVisible()
  await expect(page.getByRole('button', { name: 'Add Set' })).toBeVisible()

  await page.getByRole('button', { name: 'Add Set' }).click()

  const setInputs = page.locator('input[placeholder="reps!weight"]')
  await expect(setInputs).toHaveCount(2)

  await setInputs.first().click()
  await page.keyboard.type('10!60', { delay: 50 })
  await page.waitForTimeout(100)

  await page.getByRole('button', { name: 'Confirm set' }).first().click()
  await page.waitForTimeout(100)
  await page.getByRole('button', { name: 'Confirm set' }).first().click()

  await expect(page.getByText('repetitions')).toBeVisible()
  await expect(page.getByText('kg')).toBeVisible()
  await expect(page.getByRole('button', { name: 'Edit set' }).first()).toBeVisible()
})
