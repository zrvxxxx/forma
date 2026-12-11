import { fireEvent, render, screen } from '@testing-library/react'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import useMyExercisesQuery from '../../model/useMyExercisesQuery'

import ExerciseSelect from './ExerciseSelect'

const translate = vi.hoisted(() => {
  const messages: Record<string, string> = {
    'exercise.title': 'Exercise',
    'exercise.caption': 'Choose an exercise for statistics',
    'exercise.libraryCount': '{count} exercises',
    'exercise.ariaLabel': 'Exercise selection',
    'exercise.notSelected': 'Not selected',
    'exercise.loadingText': 'Loading exercises',
  }

  return (key: string, values?: Record<string, string | number>) => {
    const template = messages[key] ?? key

    return template.replace(/\{(\w+)\}/g, (_, name: string) => String(values?.[name] ?? ''))
  }
})

vi.mock('next-intl', () => ({
  useTranslations: () => translate,
}))
vi.mock('../../model/useMyExercisesQuery', () => ({
  default: vi.fn(),
}))

const useMyExercisesQueryMock = vi.mocked(useMyExercisesQuery)

describe('ExerciseSelect', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    useMyExercisesQueryMock.mockReturnValue({
      data: [
        { slug: 'squat', name: 'Squat' },
        { slug: 'bench', name: 'Bench press' },
      ],
      isPending: false,
    } as never)
  })

  it('renders nothing while the exercise library is unavailable', () => {
    useMyExercisesQueryMock.mockReturnValue({ data: undefined } as never)

    const { container } = render(<ExerciseSelect value="" onChange={vi.fn()} />)

    expect(container).toBeEmptyDOMElement()
  })

  it('shows a loading placeholder while the exercise library is pending', () => {
    useMyExercisesQueryMock.mockReturnValue({ data: undefined, isPending: true } as never)

    render(<ExerciseSelect value="" onChange={vi.fn()} />)

    expect(screen.getByRole('heading', { level: 2, name: 'Exercise' })).toBeInTheDocument()
    expect(screen.getByRole('status')).toHaveTextContent('Loading exercises')
    expect(screen.queryByRole('combobox')).not.toBeInTheDocument()
  })

  it('renders the selected value, exercise count and options', () => {
    render(<ExerciseSelect value="bench" onChange={vi.fn()} />)

    expect(screen.getByRole('heading', { level: 2, name: 'Exercise' })).toBeInTheDocument()
    expect(screen.getByText('2 exercises')).toBeInTheDocument()
    expect(screen.getByRole('combobox', { name: 'Exercise selection' })).toHaveValue('bench')
    expect(screen.getByRole('option', { name: 'Not selected' })).toBeInTheDocument()
    expect(screen.getByRole('option', { name: 'Squat' })).toBeInTheDocument()
    expect(screen.getByRole('option', { name: 'Bench press' })).toBeInTheDocument()
  })

  it('reports the selected exercise slug', () => {
    const onChange = vi.fn()
    render(<ExerciseSelect value="" onChange={onChange} />)

    fireEvent.change(screen.getByRole('combobox', { name: 'Exercise selection' }), {
      target: { value: 'squat' },
    })

    expect(onChange).toHaveBeenCalledWith('squat')
  })
})
