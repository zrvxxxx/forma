import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import type { UseFormRegister } from 'react-hook-form'
import { describe, expect, it, vi } from 'vitest'

import type { SetInput } from '../../model/SetInputSchema'
import { SetInputContext } from '../SetInputContext'

import RestTimer from './RestTimer'

const mockRegister = vi.fn(() => ({
  onChange: vi.fn(),
  onBlur: vi.fn(),
  name: 'input',
  ref: vi.fn(),
})) as unknown as UseFormRegister<SetInput>

const renderWithContext = (
  overrides: Partial<React.ComponentProps<typeof SetInputContext>['value']> = {},
) => {
  const value = {
    register: mockRegister,
    repetitions: '',
    weight: '',
    error: undefined,
    timeMode: 'custom',
    state: 'input',
    restTime: '45',
    isClickingButton: false,
    isSubmitted: false,
    setIsClickingButton: vi.fn(),
    setFormState: vi.fn(),
    setIsModalActive: vi.fn(),
    confirmSet: vi.fn(),
    deleteSet: vi.fn(),
    addSetValues: vi.fn(),
    ...overrides,
  }

  render(
    <SetInputContext value={value}>
      <RestTimer />
    </SetInputContext>,
  )

  return value
}

describe('RestTimer', () => {
  it('renders as button in input state', async () => {
    const user = userEvent.setup()
    const value = renderWithContext({ state: 'input', restTime: '60' })

    const button = screen.getByRole('button', { name: '60' })
    expect(button).toBeInTheDocument()
    await user.click(button)
    expect(value.setIsModalActive).toHaveBeenCalled()
  })

  it('renders as div in parsed state', () => {
    renderWithContext({ state: 'parsedBlock', restTime: '30' })
    expect(screen.getByText('30')).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: '30' })).not.toBeInTheDocument()
  })
})
