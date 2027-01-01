import { expect, test } from '@playwright/test'

import { addExercise, fillSet, mockCreateWorkout, mockExercises } from './support'

test('creates a workout with name, date, notes, exercise and set', async ({ page }) => {
  await mockExercises(page)
  const posts = mockCreateWorkout(page)

  await page.goto('/workouts/new')

  await page.getByRole('switch', { name: 'Specify workout name' }).click()
  const nameInput = page.getByPlaceholder('Specify workout name')
  await nameInput.fill('Leg day')
  await nameInput.locator('..').getByRole('button', { name: 'Confirm' }).click()
  await expect(page.getByText('Leg day')).toBeVisible()

  await page.getByRole('switch', { name: 'Set workout date' }).click()
  await page.getByLabel('Day').pressSequentially('15')
  await page.getByLabel('Month').pressSequentially('1')
  await page.getByLabel('Year').pressSequentially('2026')
  await page
    .getByLabel('Day')
    .locator('..')
    .locator('..')
    .getByRole('button', { name: 'Confirm' })
    .click()

  await page.getByRole('switch', { name: 'Mark for next workout' }).click()
  const nextNote = page.getByLabel('Notes for next workout')
  await nextNote.fill('Add weight')
  await nextNote.locator('..').getByRole('button', { name: 'Confirm' }).click()

  await page.getByRole('switch', { name: 'Review workout' }).click()
  const review = page.getByLabel('Review notes')
  await review.fill('Felt strong')
  await review.locator('..').getByRole('button', { name: 'Confirm' }).click()

  const region = await addExercise(page, 'Squat')
  await fillSet(region, '10!60')
  await region.getByRole('button', { name: 'Confirm' }).click()

  await page.getByRole('button', { name: 'Create workout' }).click()

  await expect(page).toHaveURL('/')
  expect(posts).toHaveLength(1)
  expect(posts[0]).toMatchObject({
    name: 'Leg day',
    date: '2026-01-15',
    review: 'Felt strong',
    nextNote: 'Add weight',
    exercises: [
      {
        slug: 'squat',
        timeMode: 'base',
        restTime: '03:00',
        sets: [{ weight: 60, repetitions: 10 }],
      },
    ],
  })
})

test('requires at least one exercise', async ({ page }) => {
  await mockExercises(page)
  const posts = mockCreateWorkout(page)

  await page.goto('/workouts/new')
  await page.getByRole('button', { name: 'Create workout' }).click()

  await expect(page.getByText('there must be at least one exercise')).toBeVisible()
  expect(posts).toHaveLength(0)
})

test('requires all sets to be confirmed', async ({ page }) => {
  await mockExercises(page)
  const posts = mockCreateWorkout(page)

  await page.goto('/workouts/new')
  await addExercise(page, 'Squat')
  await page.getByRole('button', { name: 'Create workout' }).click()

  await expect(page.getByText('confirm all existing sets')).toBeVisible()
  expect(posts).toHaveLength(0)
})

test('requires all exercises to be confirmed', async ({ page }) => {
  await mockExercises(page)
  const posts = mockCreateWorkout(page)

  await page.goto('/workouts/new')
  const region = await addExercise(page, 'Squat')
  await fillSet(region, '10!60')
  await page.getByRole('button', { name: 'Create workout' }).click()

  await expect(page.getByText('confirm all existing exercises')).toBeVisible()
  expect(posts).toHaveLength(0)
})

test('requires a name when the name flag is active', async ({ page }) => {
  await mockExercises(page)
  const posts = mockCreateWorkout(page)

  await page.goto('/workouts/new')
  await page.getByRole('switch', { name: 'Specify workout name' }).click()
  await page.getByRole('button', { name: 'Create workout' }).click()

  await expect(page.getByText('enter a name for the workout or remove the flag')).toBeVisible()
  expect(posts).toHaveLength(0)
})

test('requires a note when the next workout flag is active', async ({ page }) => {
  await mockExercises(page)
  const posts = mockCreateWorkout(page)

  await page.goto('/workouts/new')
  await page.getByRole('switch', { name: 'Mark for next workout' }).click()
  await page.getByRole('button', { name: 'Create workout' }).click()

  await expect(page.getByText('enter a note for the next workout or remove the flag')).toBeVisible()
  expect(posts).toHaveLength(0)
})

test('requires a review when the review flag is active', async ({ page }) => {
  await mockExercises(page)
  const posts = mockCreateWorkout(page)

  await page.goto('/workouts/new')
  await page.getByRole('switch', { name: 'Review workout' }).click()
  await page.getByRole('button', { name: 'Create workout' }).click()

  await expect(page.getByText('enter a review or remove the flag')).toBeVisible()
  expect(posts).toHaveLength(0)
})

test('rejects an invalid workout date', async ({ page }) => {
  await mockExercises(page)

  await page.goto('/workouts/new')
  await page.getByRole('switch', { name: 'Set workout date' }).click()
  await page.getByLabel('Day').pressSequentially('32')
  await page.getByLabel('Month').pressSequentially('1')
  await page.getByLabel('Year').pressSequentially('2026')
  await page
    .getByLabel('Day')
    .locator('..')
    .locator('..')
    .getByRole('button', { name: 'Confirm' })
    .click()

  await expect(page.getByText('Day: from 1 to 31')).toBeVisible()
})

test('creates a custom-rest workout', async ({ page }) => {
  await mockExercises(page)
  const posts = mockCreateWorkout(page)

  await page.goto('/workouts/new')

  await page.getByRole('button', { name: 'Add exercise' }).click()
  const dialog = page.getByRole('dialog')
  await dialog.getByRole('combobox').click()
  await dialog.getByRole('option', { name: 'Squat', exact: true }).click()
  await dialog.getByRole('switch', { name: 'Custom rest after each set' }).click()
  await dialog.getByRole('button', { name: 'Add exercise' }).click()
  await expect(dialog).not.toBeVisible()

  const region = page.getByRole('region', { name: 'Squat' })
  await region.getByRole('button', { name: '03:00' }).click()

  const restDialog = page.getByRole('dialog', { name: 'Rest Time' })
  await restDialog.getByLabel('Minutes').fill('5')
  await restDialog.getByLabel('Seconds').fill('30')
  await restDialog.getByRole('button', { name: 'Save' }).click()

  await expect(region.getByRole('button', { name: '05:30' })).toBeVisible()

  await fillSet(region, '10!60')
  await region.getByRole('button', { name: 'Confirm' }).click()
  await page.getByRole('button', { name: 'Create workout' }).click()

  await expect(page).toHaveURL('/')
  expect(posts[0].exercises[0]).toMatchObject({ slug: 'squat', timeMode: 'custom' })
  expect(posts[0].exercises[0].restTime).toBeUndefined()
  expect(posts[0].exercises[0].sets[0].restTime).toBe('05:30')
})

test('edits the base rest time and validates it', async ({ page }) => {
  await mockExercises(page)
  const posts = mockCreateWorkout(page)

  await page.goto('/workouts/new')
  const region = await addExercise(page, 'Squat')

  await region.getByRole('button', { name: /Rest per set/ }).click()
  const restDialog = page.getByRole('dialog', { name: 'Rest Time' })
  await restDialog.getByLabel('Minutes').fill('60')
  await restDialog.getByRole('button', { name: 'Save' }).click()

  await expect(restDialog.getByText('Value must be from 0 to 59')).toBeVisible()

  await restDialog.getByLabel('Minutes').fill('2')
  await restDialog.getByLabel('Seconds').fill('0')
  await restDialog.getByRole('button', { name: 'Save' }).click()

  await expect(region.getByText('02:00')).toBeVisible()

  await fillSet(region, '10!60')
  await region.getByRole('button', { name: 'Confirm' }).click()
  await page.getByRole('button', { name: 'Create workout' }).click()

  await expect(page).toHaveURL('/')
  expect(posts[0].exercises[0].restTime).toBe('02:00')
})

test('deletes a set', async ({ page }) => {
  await mockExercises(page)

  await page.goto('/workouts/new')
  const region = await addExercise(page, 'Squat')
  await region.getByRole('button', { name: 'Delete set' }).click()
  await page.getByRole('button', { name: 'Create workout' }).click()

  await expect(page.getByText('each exercise must have at least one set')).toBeVisible()
})

test('deletes an exercise', async ({ page }) => {
  await mockExercises(page)

  await page.goto('/workouts/new')
  const region = await addExercise(page, 'Squat')
  await region.getByRole('button', { name: 'Delete exercise' }).click()

  await expect(page.getByRole('region', { name: 'Squat' })).not.toBeVisible()

  await page.getByRole('button', { name: 'Create workout' }).click()

  await expect(page.getByText('there must be at least one exercise')).toBeVisible()
})

test('shows a server error when creation fails', async ({ page }) => {
  await mockExercises(page)
  mockCreateWorkout(page, {
    status: 500,
    body: { success: false, message: 'boom' },
  })

  await page.goto('/workouts/new')
  const region = await addExercise(page, 'Squat')
  await fillSet(region, '10!60')
  await region.getByRole('button', { name: 'Confirm' }).click()

  await page.getByRole('button', { name: 'Create workout' }).click()

  await expect(page.getByText('The server is not responding. Please try again.')).toBeVisible()
  await expect(page).toHaveURL('/workouts/new')
})
