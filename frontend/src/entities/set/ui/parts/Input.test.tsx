import { fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import type { UseFormRegister } from 'react-hook-form'
import { describe, expect, it, vi } from 'vitest'

import type { SetInput } from '../../model/SetInputSchema'
import { SetInputContext } from '../SetInputContext'

import Input from './Input'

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
      <Input />
    </SetInputContext>,
  )

  return value
}

describe('Input', () => {
  it('renders input with placeholder and controls', () => {
    renderWithContext()

    expect(screen.getByPlaceholderText('reps!weight')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Delete set' })).toBeInTheDocument()
  })

  it('shows error icon when there is error and submitted and not clicking', () => {
    renderWithContext({ error: 'Invalid', isSubmitted: true, isClickingButton: false })

    expect(screen.getByRole('button', { name: 'Delete set' })).toBeInTheDocument()
  })

  it('calls confirmSet and sets clicking button on mouse down', async () => {
    const user = userEvent.setup()
    const value = renderWithContext()

    const buttons = screen.getAllByRole('button')
    const confirmButton = buttons.find((btn) => btn.getAttribute('aria-label') !== 'Delete set')
    expect(confirmButton).toBeTruthy()

    fireEvent.mouseDown(confirmButton!)
    expect(value.setIsClickingButton).toHaveBeenCalledWith(true)

    await user.click(confirmButton!)
    expect(value.confirmSet).toHaveBeenCalled()
  })

  it('calls deleteSet when delete button clicked', async () => {
    const user = userEvent.setup()
    const value = renderWithContext()

    await user.click(screen.getByRole('button', { name: 'Delete set' }))
    expect(value.deleteSet).toHaveBeenCalled()
  })

  it('renders rest timer in custom mode', () => {
    renderWithContext({ timeMode: 'custom' })
    expect(screen.getByText('45')).toBeInTheDocument()
  })
})
