import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import WorkoutCard from './WorkoutCard'

describe('WorkoutCard', () => {
  it('renders workout card with date, name, meta and chevron', () => {
    const { container } = render(<WorkoutCard />)

    const button = screen.getByRole('button')
    expect(button).toBeInTheDocument()
    expect(screen.getByText('Fri, Sep 12')).toBeInTheDocument()
    expect(screen.getByText('Push Day')).toBeInTheDocument()
    expect(screen.getByText(/4 Exercises/)).toBeInTheDocument()
    expect(screen.getByText(/21 Sets/)).toBeInTheDocument()
    expect(screen.getByText(/47 min/)).toBeInTheDocument()
    expect(container.querySelector('svg')).not.toBeNull()
  })
})
