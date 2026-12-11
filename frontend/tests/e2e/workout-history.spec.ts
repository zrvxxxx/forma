import { expect, test } from '@playwright/test'

import { mockWorkoutPages } from './support'
import type { WorkoutFixture } from './support'

const workout = (overrides: Partial<WorkoutFixture> = {}): WorkoutFixture => ({
  id: 'w-1',
  name: 'Leg day',
  date: '2026-09-12',
  review: 'Felt strong',
  nextNote: 'Add weight',
  exercises: [
    {
      id: 'e-1',
      name: 'Squat',
      restType: 'base',
      restTime: 180,
      sets: [{ id: 's-1', weight: 60, repetitions: 10, restTime: null }],
    },
  ],
  ...overrides,
})

test('shows an empty state without workouts', async ({ page }) => {
  mockWorkoutPages(page, [{ workouts: [] }])

  await page.goto('/workouts')

  await expect(page.getByText('Create your first workout')).toBeVisible()
})

test('groups workouts by month and shows their names', async ({ page }) => {
  mockWorkoutPages(page, [
    {
      workouts: [
        workout(),
        workout({ id: 'w-2', name: 'Push day', date: '2026-09-05' }),
        workout({ id: 'w-3', name: 'Pull day', date: '2026-08-28' }),
      ],
    },
  ])

  await page.goto('/workouts')

  await expect(page.getByRole('heading', { name: 'September 2026' })).toBeVisible()
  await expect(page.getByRole('heading', { name: 'August 2026' })).toBeVisible()
  await expect(page.getByText('Leg day')).toBeVisible()
  await expect(page.getByText('Push day')).toBeVisible()
  await expect(page.getByText('Pull day')).toBeVisible()
})

test('opens and closes the workout details modal', async ({ page }) => {
  mockWorkoutPages(page, [{ workouts: [workout()] }])

  await page.goto('/workouts')
  await page.getByRole('button', { name: /Leg day/ }).click()

  const dialog = page.getByRole('dialog')

  await expect(dialog).toBeVisible()
  await expect(dialog.getByText('Squat')).toBeVisible()
  await expect(dialog.getByText('Set 1')).toBeVisible()
  await expect(dialog.getByText('60 kg')).toBeVisible()
  await expect(dialog.getByText('Next Session')).toBeVisible()
  await expect(dialog.getByText('Add weight')).toBeVisible()
  await expect(dialog.getByText('Review')).toBeVisible()
  await expect(dialog.getByText('Felt strong')).toBeVisible()

  await dialog.getByRole('button', { name: 'Close' }).click()

  await expect(dialog).not.toBeVisible()
})

test('loads the next page when the cursor is present', async ({ page }) => {
  mockWorkoutPages(page, [
    { workouts: [workout()], next_cursor: 'cursor-2' },
    { workouts: [workout({ id: 'w-2', name: 'Push day', date: '2026-09-01' })] },
  ])

  await page.goto('/workouts')

  await expect(page.getByText('Leg day')).toBeVisible()

  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight))

  await expect(page.getByText('Push day')).toBeVisible()
})
