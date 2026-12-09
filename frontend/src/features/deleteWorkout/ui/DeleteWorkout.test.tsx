import { render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'

import DeleteWorkout from './DeleteWorkout'

vi.mock('next-intl', () => ({
  useTranslations: () => (key: string) => (key === 'button' ? 'Delete workout' : key),
}))

describe('DeleteWorkout', () => {
  it('renders a delete workout button', () => {
    render(<DeleteWorkout />)

    expect(screen.getByRole('button', { name: 'Delete workout' })).toHaveAttribute(
      'type',
      'button',
    )
  })
})
