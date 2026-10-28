import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import Header from './Header'

describe('Header', () => {
  it('renders title and optional back link', () => {
    render(<Header title="Settings" />)

    expect(screen.getByRole('heading', { level: 1, name: 'Settings' })).toBeInTheDocument()
  })

  it('renders header with href link', () => {
    render(<Header title="Back" href="/" />)

    expect(screen.getByRole('heading', { level: 1, name: 'Back' })).toBeInTheDocument()
  })
})
