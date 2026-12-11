import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import DeleteWorkout from './DeleteWorkout'

const { onClick, useDeleteWorkoutMock } = vi.hoisted(() => ({
  onClick: vi.fn(),
  useDeleteWorkoutMock: vi.fn(),
}))

vi.mock('next-intl', () => ({
  useTranslations: () => (key: string) => (key === 'button' ? 'Delete workout' : key),
}))

vi.mock('../model/useDeleteWorkout', () => ({
  default: useDeleteWorkoutMock,
}))

describe('DeleteWorkout', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    useDeleteWorkoutMock.mockReturnValue({ onClick })
  })

  it('renders a delete workout button for the given workout', () => {
    render(<DeleteWorkout id="workout-1" />)

    expect(useDeleteWorkoutMock).toHaveBeenCalledWith('workout-1')
    expect(screen.getByRole('button', { name: 'Delete workout' })).toHaveAttribute('type', 'button')
  })

  it('requests workout deletion when clicked', async () => {
    const user = userEvent.setup()
    render(<DeleteWorkout id="workout-1" />)

    await user.click(screen.getByRole('button', { name: 'Delete workout' }))

    expect(onClick).toHaveBeenCalledTimes(1)
  })
})
