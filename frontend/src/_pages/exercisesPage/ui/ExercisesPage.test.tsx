import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'

import type { ExerciseLibrary } from '@/entities/exercise/model/types'
import useExercisesQuery from '@/entities/exercise/model/useExercisesQuery'

import ExercisesPage from './ExercisesPage'

vi.mock('next/link', () => ({
  default: ({ children, ...props }: { children: React.ReactNode; href?: string }) => (
    <a {...props}>{children}</a>
  ),
}))

vi.mock('@/entities/exercise/model/useExercisesQuery', () => ({
  default: vi.fn(),
}))

const useExercisesQueryMock = vi.mocked(useExercisesQuery)

const exercises: ExerciseLibrary[] = [
  { slug: 'squat', name: 'Приседания' },
  { slug: 'bench-press', name: 'Жим лёжа' },
  { slug: 'plank', name: 'Планка' },
]

const mockQuery = (data: ExerciseLibrary[] | null | undefined, isPending = false) => {
  useExercisesQueryMock.mockReturnValue({
    data,
    isPending,
  } as unknown as ReturnType<typeof useExercisesQuery>)
}

describe('ExercisesPage', () => {
  it('renders the title and loading state while exercises are loading', () => {
    mockQuery(undefined, true)

    render(<ExercisesPage />)

    expect(screen.getByRole('heading', { level: 1, name: 'Exercises' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Back' })).toHaveAttribute('href', '/')
    expect(screen.getByRole('status', { name: 'Exercises' })).toBeInTheDocument()
    expect(screen.queryByRole('list')).not.toBeInTheDocument()
  })

  it('renders all exercises as links to their individual pages', () => {
    mockQuery(exercises)

    render(<ExercisesPage />)

    const items = screen.getAllByRole('listitem')
    expect(items.map((item) => item.textContent)).toEqual(['Приседания', 'Жим лёжа', 'Планка'])
    expect(screen.getByRole('link', { name: 'Приседания' })).toHaveAttribute(
      'href',
      '/exercises/squat',
    )
    expect(screen.getByRole('link', { name: 'Жим лёжа' })).toHaveAttribute(
      'href',
      '/exercises/bench-press',
    )
    expect(screen.getByRole('link', { name: 'Планка' })).toHaveAttribute('href', '/exercises/plank')
  })

  it('filters exercises by name', () => {
    mockQuery(exercises)

    render(<ExercisesPage />)

    fireEvent.change(screen.getByRole('searchbox', { name: 'Search exercises' }), {
      target: { value: 'план' },
    })

    expect(screen.getByRole('link', { name: 'Планка' })).toBeInTheDocument()
    expect(screen.queryByRole('link', { name: 'Приседания' })).not.toBeInTheDocument()
    expect(screen.queryByRole('link', { name: 'Жим лёжа' })).not.toBeInTheDocument()
  })

  it('matches exercises without requiring the letter yo', () => {
    mockQuery(exercises)

    render(<ExercisesPage />)

    fireEvent.change(screen.getByRole('searchbox', { name: 'Search exercises' }), {
      target: { value: 'жим лежа' },
    })

    expect(screen.getByRole('link', { name: 'Жим лёжа' })).toBeInTheDocument()
    expect(screen.queryByRole('link', { name: 'Приседания' })).not.toBeInTheDocument()
  })

  it('shows a no results state when nothing matches the search', () => {
    mockQuery(exercises)

    render(<ExercisesPage />)

    fireEvent.change(screen.getByRole('searchbox', { name: 'Search exercises' }), {
      target: { value: 'тяга' },
    })

    expect(screen.getByText('Nothing found')).toBeInTheDocument()
    expect(screen.queryByRole('list')).not.toBeInTheDocument()
  })

  it('renders an empty state when there are no exercises', () => {
    mockQuery(null)

    render(<ExercisesPage />)

    expect(screen.getByText('Create your first exercise')).toBeInTheDocument()
    expect(screen.queryByRole('searchbox')).not.toBeInTheDocument()
    expect(screen.queryByRole('list')).not.toBeInTheDocument()
  })
})
