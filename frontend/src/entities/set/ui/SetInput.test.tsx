import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'

import type { SetInputProps } from '../model/types'

import SetInput from './SetInput'

const setup = (overrides: Partial<SetInputProps> = {}) => {
  const props: SetInputProps = {
    index: 0,
    exerciseIndex: 0,
    timeMode: 'base',
    restTime: '45',
    setIsModalActive: vi.fn(),
    addSetValues: vi.fn(),
    deleteSet: vi.fn(),
    ...overrides,
  }

  render(<SetInput {...props} />)

  return props
}

const getSetInput = () => screen.getByLabelText('New set, repetitions and weight')

describe('SetInput', () => {
  it('renders the input with delete and confirm controls', () => {
    setup()

    expect(getSetInput()).toHaveAttribute('placeholder', 'reps!weight')
    expect(screen.getByRole('button', { name: 'Delete set' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Confirm set' })).toBeInTheDocument()
  })

  it('blocks confirmation of an invalid set and focuses the input', async () => {
    const user = userEvent.setup()
    const props = setup()

    await user.click(screen.getByRole('button', { name: 'Confirm set' }))

    expect(props.addSetValues).not.toHaveBeenCalled()
    expect(screen.queryByRole('button', { name: 'Confirm set' })).not.toBeInTheDocument()
    expect(getSetInput()).toHaveAttribute('aria-invalid', 'true')
    expect(getSetInput()).toHaveFocus()
    expect(getSetInput()).toBeInTheDocument()
  })

  it('restores the confirm control once the input becomes valid', async () => {
    const user = userEvent.setup()
    setup()

    await user.click(screen.getByRole('button', { name: 'Confirm set' }))
    await user.type(getSetInput(), '10!60')
    await user.tab()

    expect(getSetInput()).toHaveAttribute('aria-invalid', 'false')
    expect(screen.getByRole('button', { name: 'Confirm set' })).toBeInTheDocument()
  })

  it('confirms a set with repetitions and weight and switches to the parsed view', async () => {
    const user = userEvent.setup()
    const props = setup({ index: 2, exerciseIndex: 1 })

    await user.type(getSetInput(), '10!60')
    await user.click(screen.getByRole('button', { name: 'Confirm set' }))

    expect(props.addSetValues).toHaveBeenCalledWith(10, 60, true, 2, 1)
    expect(screen.getByText('repetitions')).toBeInTheDocument()
    expect(screen.getByText('kg')).toBeInTheDocument()
    expect(screen.getByRole('button')).toBeInTheDocument()
    expect(screen.queryByLabelText('New set, repetitions and weight')).not.toBeInTheDocument()
  })

  it('confirms a repetitions-only set without a weight', async () => {
    const user = userEvent.setup()
    const props = setup({ index: 0, exerciseIndex: 0 })

    await user.type(getSetInput(), '12')
    await user.click(screen.getByRole('button', { name: 'Confirm set' }))

    expect(props.addSetValues).toHaveBeenCalledWith(12, null, true, 0, 0)
    expect(screen.getByText('repetitions')).toBeInTheDocument()
    expect(screen.queryByText('kg')).not.toBeInTheDocument()
  })

  it('confirms a weight-only set without repetitions', async () => {
    const user = userEvent.setup()
    const props = setup({ index: 1, exerciseIndex: 3 })

    await user.type(getSetInput(), '!50')
    await user.click(screen.getByRole('button', { name: 'Confirm set' }))

    expect(props.addSetValues).toHaveBeenCalledWith(null, 50, true, 1, 3)
    expect(screen.getByText('kg')).toBeInTheDocument()
    expect(screen.queryByText('repetitions')).not.toBeInTheDocument()
  })

  it('returns to the input state from the parsed view', async () => {
    const user = userEvent.setup()
    setup()

    await user.type(getSetInput(), '10!60')
    await user.click(screen.getByRole('button', { name: 'Confirm set' }))
    await user.click(screen.getByRole('button'))

    expect(getSetInput()).toBeInTheDocument()
    expect(screen.queryAllByRole('button').some((b) => !b.hasAttribute('aria-label'))).toBe(false)
    expect(screen.getByRole('button', { name: 'Confirm set' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Delete set' })).toBeInTheDocument()
  })

  it('calls deleteSet when the delete button is clicked', async () => {
    const user = userEvent.setup()
    const props = setup({ index: 4, exerciseIndex: 2 })

    await user.click(screen.getByRole('button', { name: 'Delete set' }))

    expect(props.deleteSet).toHaveBeenCalledWith(4, 2)
  })

  it('shows no rest timer in base timeMode', () => {
    setup({ timeMode: 'base' })

    expect(screen.queryByRole('button', { name: '45' })).not.toBeInTheDocument()
  })

  it('opens the rest modal from the rest timer in custom timeMode', async () => {
    const user = userEvent.setup()
    const props = setup({ timeMode: 'custom', restTime: '45', index: 1, exerciseIndex: 2 })

    const restTimer = screen.getByRole('button', { name: '45' })
    await user.click(restTimer)

    expect(props.setIsModalActive).toHaveBeenCalledWith({
      time: '45',
      exerciseIndex: 2,
      setIndex: 1,
    })
  })
})
