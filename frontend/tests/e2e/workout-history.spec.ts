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

test('navigates to the workout details page from a card', async ({ page }) => {
  const workoutId = '11111111-1111-4111-8111-111111111111'
  mockWorkoutPages(page, [{ workouts: [workout({ id: workoutId })] }])

  await page.route(new RegExp(`/api/v1/workouts/${workoutId}(?:\\?.*)?$`), (route) =>
    route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({
        success: true,
        data: {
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
              groups: [
                { group: 'legs', role: 'agonist' },
                { group: 'core', role: 'stabilizer' },
              ],
              sets: [{ id: 's-1', weight: 60, repetitions: 10, restTime: null }],
            },
            {
              id: 'e-2',
              name: 'Wide pull-up',
              restType: 'custom',
              groups: [
                { group: 'back', role: 'agonist' },
                { group: 'arms', role: 'synergist' },
              ],
              sets: [{ id: 's-2', weight: null, repetitions: 8, restTime: 120 }],
            },
          ],
        },
      }),
    }),
  )

  await page.goto('/workouts')
  await page.getByRole('link', { name: /Leg day/ }).click()

  await expect(page).toHaveURL(`/workouts/${workoutId}`)
  await expect(page.getByRole('heading', { level: 1, name: 'Leg day' })).toBeVisible()
  await expect(page.getByRole('heading', { level: 3, name: 'Squat' })).toBeVisible()
  await expect(page.getByRole('heading', { level: 3, name: 'Wide pull-up' })).toBeVisible()
  await expect(page.getByText('05 min 00 sec')).toBeVisible()
  await expect(page.getByText('Next Session')).toBeVisible()
  await expect(page.getByText('Add weight')).toBeVisible()
  await expect(page.getByText('Review')).toBeVisible()
  await expect(page.getByText('Felt strong')).toBeVisible()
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
