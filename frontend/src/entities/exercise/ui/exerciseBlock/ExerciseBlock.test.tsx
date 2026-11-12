import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'

import type { ExerciseBlockProps } from '../../model/types'

import ExerciseBlock from './ExerciseBlock'

const setup = (overrides: Partial<ExerciseBlockProps> = {}) => {
  const props: ExerciseBlockProps = {
    index: 0,
    sets: [],
    name: 'Bench Press',
    timeMode: 'base',
    restTime: '60',
    renderSets: vi.fn(),
    setIsModalActive: vi.fn(),
    setExerciseConfirmed: vi.fn(),
    addSet: vi.fn(),
    deleteExercise: vi.fn(),
    ...overrides,
  }

  render(<ExerciseBlock {...props} />)

  return props
}

describe('ExerciseBlock', () => {
  it('renders the exercise name, section label and children', () => {
    setup({ renderSets: () => <span>First set</span> })

    expect(screen.getByRole('region', { name: 'Bench Press' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 2, name: 'Bench Press' })).toBeInTheDocument()
    expect(screen.getByText('First set')).toBeInTheDocument()
  })

  it('starts unconfirmed with delete, confirm and add set controls', () => {
    setup()

    expect(screen.getByRole('button', { name: 'Delete exercise' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Confirm set' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Add Set' })).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Edit set' })).not.toBeInTheDocument()
  })

  it('hides edit mode controls and shows the edit button after confirmation', async () => {
    const user = userEvent.setup()
    setup()

    await user.click(screen.getByRole('button', { name: 'Confirm set' }))

    expect(screen.getByRole('button', { name: 'Edit set' })).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Delete exercise' })).not.toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Confirm set' })).not.toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Add Set' })).not.toBeInTheDocument()
  })

  it('returns to the unconfirmed state when the edit button is clicked', async () => {
    const user = userEvent.setup()
    setup()

    await user.click(screen.getByRole('button', { name: 'Confirm set' }))
    await user.click(screen.getByRole('button', { name: 'Edit set' }))

    expect(screen.getByRole('button', { name: 'Delete exercise' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Confirm set' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Add Set' })).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Edit set' })).not.toBeInTheDocument()
  })

  it('calls deleteExercise when the delete button is clicked', async () => {
    const user = userEvent.setup()
    const props = setup()

    await user.click(screen.getByRole('button', { name: 'Delete exercise' }))

    expect(props.deleteExercise).toHaveBeenCalledTimes(1)
  })

  it('calls addSet when the add set button is clicked', async () => {
    const user = userEvent.setup()
    const props = setup()

    await user.click(screen.getByRole('button', { name: 'Add Set' }))

    expect(props.addSet).toHaveBeenCalledTimes(1)
  })

  it('opens the rest modal from the interactive rest row in base timeMode', async () => {
    const user = userEvent.setup()
    const props = setup({ timeMode: 'base', restTime: '90' })

    const restRow = screen.getByRole('button', { name: /rest/i })
    expect(restRow).toHaveTextContent('90')

    await user.click(restRow)

    expect(props.setIsModalActive).toHaveBeenCalledWith({ time: '90', exerciseIndex: 0 })
  })

  it('renders a non-interactive custom rest row in custom timeMode', () => {
    const props = setup({ timeMode: 'custom' })

    expect(screen.getByText('Rest per set')).toBeInTheDocument()
    expect(screen.getByText('Custom')).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: /rest/i })).not.toBeInTheDocument()
    expect(props.setIsModalActive).not.toHaveBeenCalled()
  })
})
