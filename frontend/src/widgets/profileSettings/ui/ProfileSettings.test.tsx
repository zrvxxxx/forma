import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import ProfileSettings from './ProfileSettings'

describe('ProfileSettings', () => {
  it('renders profile section with fields', () => {
    render(<ProfileSettings />)

    expect(screen.getByRole('region', { name: 'Profile' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 2, name: 'Profile' })).toBeInTheDocument()
    expect(screen.getByText('Your personal information.')).toBeInTheDocument()
    expect(screen.getByLabelText('Name')).toHaveValue('Alex')
  })
})
