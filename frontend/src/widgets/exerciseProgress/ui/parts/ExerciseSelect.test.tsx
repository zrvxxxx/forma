import { fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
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
    searchExercises: 'Search exercises',
    clearSearch: 'Clear search',
    noSearchResults: 'Nothing found',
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

  it('shows a skeleton while the exercise library is pending', () => {
    useMyExercisesQueryMock.mockReturnValue({ data: undefined, isPending: true } as never)

    render(<ExerciseSelect value="" onChange={vi.fn()} />)

    const status = screen.getByRole('status', { name: 'Loading exercises' })
    expect(status.querySelector('.skeleton')).toBeInTheDocument()
    expect(screen.queryByRole('heading', { level: 2, name: 'Exercise' })).not.toBeInTheDocument()
    expect(screen.queryByRole('combobox')).not.toBeInTheDocument()
  })

  it('renders the selected value, exercise count and options', async () => {
    const user = userEvent.setup()
    render(<ExerciseSelect value="bench" onChange={vi.fn()} />)

    const combobox = screen.getByRole('combobox', { name: 'Exercise selection' })
    expect(screen.getByRole('heading', { level: 2, name: 'Exercise' })).toBeInTheDocument()
    expect(screen.getByText('2 exercises')).toBeInTheDocument()
    expect(combobox).toHaveValue('Bench press')

    await user.click(combobox)

    expect(screen.getByRole('option', { name: 'Not selected' })).toBeInTheDocument()
    expect(screen.getByRole('option', { name: 'Squat' })).toBeInTheDocument()
    expect(screen.getByRole('option', { name: 'Bench press' })).toBeInTheDocument()
  })

  it('reports the selected exercise slug', async () => {
    const user = userEvent.setup()
    const onChange = vi.fn()
    render(<ExerciseSelect value="" onChange={onChange} />)

    await user.click(screen.getByRole('combobox', { name: 'Exercise selection' }))
    await user.click(screen.getByRole('option', { name: 'Squat' }))

    expect(onChange).toHaveBeenCalledWith('squat')
  })

  it('reports an empty value when selection is cleared', async () => {
    const user = userEvent.setup()
    const onChange = vi.fn()
    render(<ExerciseSelect value="squat" onChange={onChange} />)

    await user.click(screen.getByRole('combobox', { name: 'Exercise selection' }))
    await user.click(screen.getByRole('option', { name: 'Not selected' }))

    expect(onChange).toHaveBeenCalledWith('')
  })

  it('filters options by search query', async () => {
    const user = userEvent.setup()
    render(<ExerciseSelect value="" onChange={vi.fn()} />)

    const combobox = screen.getByRole('combobox', { name: 'Exercise selection' })
    await user.click(combobox)
    fireEvent.change(combobox, { target: { value: 'bench' } })

    expect(screen.getByRole('option', { name: 'Bench press' })).toBeInTheDocument()
    expect(screen.queryByRole('option', { name: 'Squat' })).not.toBeInTheDocument()
    expect(screen.queryByRole('option', { name: 'Not selected' })).not.toBeInTheDocument()
  })

  it('filters out a selected exercise that does not match the query', async () => {
    const user = userEvent.setup()
    render(<ExerciseSelect value="squat" onChange={vi.fn()} />)

    const combobox = screen.getByRole('combobox', { name: 'Exercise selection' })
    await user.click(combobox)
    fireEvent.change(combobox, { target: { value: 'bench' } })

    expect(screen.getByRole('option', { name: 'Bench press' })).toBeInTheDocument()
    expect(screen.queryByRole('option', { name: 'Squat' })).not.toBeInTheDocument()
  })

  it('clears the search after selecting an exercise', async () => {
    const user = userEvent.setup()
    const onChange = vi.fn()
    render(<ExerciseSelect value="" onChange={onChange} />)

    const combobox = screen.getByRole('combobox', { name: 'Exercise selection' })
    await user.click(combobox)
    await user.type(combobox, 'bench')
    await user.click(screen.getByRole('option', { name: 'Bench press' }))

    expect(onChange).toHaveBeenCalledWith('bench')
    expect(combobox).toHaveValue('Not selected')
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument()
  })

  it('shows a message when no exercises match the search', async () => {
    const user = userEvent.setup()
    render(<ExerciseSelect value="" onChange={vi.fn()} />)

    const combobox = screen.getByRole('combobox', { name: 'Exercise selection' })
    await user.click(combobox)
    await user.type(combobox, 'deadlift')

    expect(screen.getByText('Nothing found')).toBeInTheDocument()
  })
})
