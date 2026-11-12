import { render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'

vi.mock('@/app/_providers/UserProvider', () => ({
  useUser: () => ({ user: 'Alex' }),
}))

import ProfileSettings from './ProfileSettings'

describe('ProfileSettings', () => {
  it('renders profile section with fields', () => {
    render(<ProfileSettings />)

    expect(screen.getByRole('region', { name: 'Profile' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 2, name: 'Profile' })).toBeInTheDocument()
    expect(screen.getByText('Your personal information.')).toBeInTheDocument()
    expect(screen.getByText('Alex')).toBeInTheDocument()
  })
})
