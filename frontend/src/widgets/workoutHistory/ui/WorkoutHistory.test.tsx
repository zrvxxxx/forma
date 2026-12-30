import { act, render, screen } from '@testing-library/react'
import { beforeEach, describe, expect, it, vi } from 'vitest'

const { useWorkoutsQueryMock } = vi.hoisted(() => ({
  useWorkoutsQueryMock: vi.fn(),
}))

vi.mock('@/widgets/workoutHistory/model/useWorkoutsQuery', () => ({
  default: useWorkoutsQueryMock,
}))

vi.mock('next/link', () => ({
  default: ({ children, href, ...props }: { children: React.ReactNode; href: string }) => (
    <a href={href} {...props}>
      {children}
    </a>
  ),
}))

import WorkoutHistory from './WorkoutHistory'

const workouts = [
  [
    { id: 'w-1', name: null, date: '2026-09-12', exercises: [] },
    { id: 'w-2', name: null, date: '2026-09-10', exercises: [] },
    { id: 'w-3', name: null, date: '2026-09-08', exercises: [] },
    { id: 'w-4', name: null, date: '2026-08-30', exercises: [] },
    { id: 'w-5', name: null, date: '2026-08-28', exercises: [] },
  ],
]

const mockQuery = (overrides: Record<string, unknown> = {}) => {
  useWorkoutsQueryMock.mockReturnValue({
    data: workouts,
    fetchNextPage: vi.fn(),
    hasNextPage: false,
    ...overrides,
  })
}

describe('WorkoutHistory', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    mockQuery()
  })

  it('renders history months with workout cards', () => {
    render(<WorkoutHistory />)

    expect(screen.getByRole('heading', { level: 2, name: 'September 2026' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 2, name: 'August 2026' })).toBeInTheDocument()
    expect(screen.getAllByRole('link')).toHaveLength(5)
  })

  it('shows a skeleton while workouts are pending', () => {
    mockQuery({ data: undefined, isPending: true })

    render(<WorkoutHistory />)

    const status = screen.getByRole('status', { name: 'Loading' })
    expect(status.querySelector('.skeleton')).toBeInTheDocument()
    expect(screen.queryByRole('heading', { level: 2 })).not.toBeInTheDocument()
  })

  it('shows skeleton cards while the next page is loading', () => {
    mockQuery({ isFetchingNextPage: true })

    render(<WorkoutHistory />)

    const status = screen.getByRole('status', { name: 'Loading' })
    expect(status.querySelectorAll('.skeleton')).toHaveLength(2)
  })

  it('renders the empty state when no workouts are loaded', () => {
    mockQuery({ data: [[]] })

    render(<WorkoutHistory />)

    expect(screen.getByText('Create your first workout')).toBeInTheDocument()
    expect(screen.queryByRole('heading', { level: 2 })).not.toBeInTheDocument()
  })

  it('renders nothing except the loader while data is unavailable', () => {
    mockQuery({ data: undefined })

    const { container } = render(<WorkoutHistory />)

    expect(container).not.toBeEmptyDOMElement()
    expect(screen.queryByText('Create your first workout')).not.toBeInTheDocument()
    expect(screen.queryByRole('heading', { level: 2 })).not.toBeInTheDocument()
  })

  it('uses the raw month key when a workout date cannot be parsed', () => {
    mockQuery({
      data: [[{ id: 'w-1', name: null, date: 'unknown-date', exercises: [] }]],
    })

    render(<WorkoutHistory />)

    expect(screen.getByRole('heading', { level: 2, name: 'unknown' })).toBeInTheDocument()
  })

  it('skips workouts without a date when grouping by month', () => {
    mockQuery({
      data: [[{ id: 'w-1', name: null, date: null, exercises: [] }]],
    })

    render(<WorkoutHistory />)

    expect(screen.queryByRole('heading', { level: 2 })).not.toBeInTheDocument()
    expect(screen.queryByRole('link')).not.toBeInTheDocument()
  })

  it('fetches the next page when the loader intersects and more pages exist', () => {
    const fetchNextPage = vi.fn()
    mockQuery({ fetchNextPage, hasNextPage: true })
    let callback: IntersectionObserverCallback | undefined
    const observeMock = vi.fn()
    const disconnect = vi.fn()

    class IntersectionObserverMock {
      readonly root = null
      readonly rootMargin = ''
      readonly thresholds: readonly number[] = []

      constructor(cb: IntersectionObserverCallback) {
        callback = cb
      }

      observe = observeMock
      unobserve = vi.fn()
      disconnect = disconnect
      takeRecords = vi.fn(() => [])
    }

    vi.stubGlobal('IntersectionObserver', IntersectionObserverMock)
    const { unmount } = render(<WorkoutHistory />)

    expect(observeMock).toHaveBeenCalledTimes(1)

    act(() => {
      callback?.(
        [{ isIntersecting: false } as IntersectionObserverEntry],
        {} as IntersectionObserver,
      )
    })
    expect(fetchNextPage).not.toHaveBeenCalled()

    act(() => {
      callback?.(
        [{ isIntersecting: true } as IntersectionObserverEntry],
        {} as IntersectionObserver,
      )
    })
    expect(fetchNextPage).toHaveBeenCalledTimes(1)

    unmount()
    expect(disconnect).toHaveBeenCalledTimes(1)
  })

  it('does not fetch another page when there is no next page', () => {
    const fetchNextPage = vi.fn()
    mockQuery({ fetchNextPage, hasNextPage: false })
    let callback: IntersectionObserverCallback | undefined

    class IntersectionObserverMock {
      readonly root = null
      readonly rootMargin = ''
      readonly thresholds: readonly number[] = []

      constructor(cb: IntersectionObserverCallback) {
        callback = cb
      }

      observe = vi.fn()
      unobserve = vi.fn()
      disconnect = vi.fn()
      takeRecords = vi.fn(() => [])
    }

    vi.stubGlobal('IntersectionObserver', IntersectionObserverMock)
    render(<WorkoutHistory />)

    act(() => {
      callback?.(
        [{ isIntersecting: true } as IntersectionObserverEntry],
        {} as IntersectionObserver,
      )
    })

    expect(fetchNextPage).not.toHaveBeenCalled()
  })
})
