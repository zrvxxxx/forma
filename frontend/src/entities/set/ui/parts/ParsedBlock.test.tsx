import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import type { UseFormRegister } from 'react-hook-form'
import { describe, expect, it, vi } from 'vitest'

import type { SetInput } from '../../model/SetInputSchema'
import { SetInputContext } from '../SetInputContext'

import ParsedBlock from './ParsedBlock'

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
    timeMode: 'base',
    state: 'parsedBlock',
    restTime: '45',
    isClickingButton: false,
    isSubmitted: true,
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
      <ParsedBlock />
    </SetInputContext>,
  )

  return value
}

describe('ParsedBlock', () => {
  it('shows repetitions and weight with separator', () => {
    renderWithContext({ repetitions: '10', weight: '60' })

    expect(screen.getByText('10')).toBeInTheDocument()
    expect(screen.getByText('repetitions')).toBeInTheDocument()
    expect(screen.getByText('60')).toBeInTheDocument()
    expect(screen.getByText('kg')).toBeInTheDocument()
  })

  it('shows only repetitions when no weight', () => {
    renderWithContext({ repetitions: '12', weight: '' })

    expect(screen.getByText('12')).toBeInTheDocument()
    expect(screen.getByText('repetitions')).toBeInTheDocument()
    expect(screen.queryByText('kg')).not.toBeInTheDocument()
  })

  it('shows only weight when no repetitions', () => {
    renderWithContext({ repetitions: '', weight: '50' })

    expect(screen.getByText('50')).toBeInTheDocument()
    expect(screen.getByText('kg')).toBeInTheDocument()
    expect(screen.queryByText('repetitions')).not.toBeInTheDocument()
  })

  it('switches to input state on edit', async () => {
    const user = userEvent.setup()
    const value = renderWithContext({ repetitions: '10', weight: '60' })

    await user.click(screen.getByRole('button'))
    expect(value.setFormState).toHaveBeenCalledWith('input')
  })

  it('renders rest timer in custom mode', () => {
    renderWithContext({ repetitions: '10', weight: '60', timeMode: 'custom' })
    expect(screen.getByText('45')).toBeInTheDocument()
  })
})
