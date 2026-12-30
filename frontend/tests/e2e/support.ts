import { expect } from '@playwright/test'
import type { Locator, Page, Route } from '@playwright/test'

export const TEST_USER = { name: 'TestUser', password: 'secret123' }

export const EXERCISES = [
  { slug: 'squat', name: 'Squat' },
  { slug: 'wide-pull-up', name: 'Wide pull-up' },
  { slug: 'military-push-up', name: 'Military push-up' },
]

export interface WorkoutSetFixture {
  id: string
  weight: number | null
  repetitions: number | null
  restTime?: number | null
}

export interface WorkoutExerciseFixture {
  id: string
  name: string
  restType: 'base' | 'custom'
  restTime?: number
  sets: WorkoutSetFixture[]
}

export interface WorkoutFixture {
  id: string
  name: string | null
  date: string
  review: string | null
  nextNote: string | null
  exercises: WorkoutExerciseFixture[]
}

export interface WorkoutPayload {
  name: string | null
  date: string
  review: string | null
  nextNote: string | null
  exercises: {
    slug: string
    timeMode: string
    restTime?: number
    sets: {
      weight: number | null
      repetitions: number | null
      restTime?: number
    }[]
  }[]
}

const json = async (route: Route, status: number, body: unknown) =>
  route.fulfill({
    status,
    contentType: 'application/json',
    body: JSON.stringify(body),
  })

export const mockExercises = (page: Page) =>
  page.route('**/api/v1/exercises**', (route) =>
    json(route, 200, { success: true, data: EXERCISES }),
  )

export const mockLogin = (
  page: Page,
  response: { status: number; body: unknown } = {
    status: 200,
    body: {
      success: true,
      data: { user: { name: TEST_USER.name }, csrfToken: 'test-csrf' },
    },
  },
) => page.route('**/api/v1/auth/login', (route) => json(route, response.status, response.body))

export const mockRegister = (
  page: Page,
  response: { status: number; body: unknown } = {
    status: 201,
    body: {
      success: true,
      data: { user: { name: TEST_USER.name }, csrfToken: 'test-csrf' },
    },
  },
) => page.route('**/api/v1/auth/register', (route) => json(route, response.status, response.body))

export const mockCreateWorkout = (
  page: Page,
  response: { status: number; body: unknown } = { status: 201, body: { success: true } },
) => {
  const posts: WorkoutPayload[] = []

  page.route('**/api/v1/workouts**', async (route) => {
    if (route.request().method() === 'POST') {
      posts.push(route.request().postDataJSON() as WorkoutPayload)
      await json(route, response.status, response.body)
      return
    }

    await json(route, 200, { success: true, data: { workouts: [] } })
  })

  return posts
}

export const mockWorkoutPages = (
  page: Page,
  pages: { workouts: WorkoutFixture[]; next_cursor?: string }[],
) => {
  let call = 0

  page.route('**/api/v1/workouts**', async (route) => {
    const data = pages[Math.min(call, pages.length - 1)]
    call += 1

    await json(route, 200, { success: true, data })
  })
}

export const login = async (page: Page, name = TEST_USER.name, password = TEST_USER.password) => {
  await page.goto('/sign-in')
  await page.getByPlaceholder('e.g. egor').fill(name)
  await page.getByPlaceholder('e.g. 1qaz2wsx').fill(password)
  await page.getByRole('button', { name: 'Sign in' }).click()
  await expect(page).toHaveURL('/')
}

export const addExercise = async (page: Page, name: string): Promise<Locator> => {
  await page.getByRole('button', { name: 'Add exercise' }).click()

  const dialog = page.getByRole('dialog')
  await dialog.getByRole('combobox').click()
  await dialog.getByRole('option', { name, exact: true }).click()
  await dialog.getByRole('button', { name: 'Add exercise' }).click()

  await expect(dialog).not.toBeVisible()

  return page.getByRole('region', { name })
}

export const fillSet = async (region: Locator, value: string) => {
  const input = region.getByPlaceholder('reps!weight')

  await input.fill(value)
  await input.locator('..').getByRole('button', { name: 'Confirm' }).click()
}
