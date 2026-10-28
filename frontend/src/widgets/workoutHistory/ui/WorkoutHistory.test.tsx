import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import WorkoutHistory from './WorkoutHistory'

describe('WorkoutHistory', () => {
  it('renders history months with workout cards', () => {
    render(<WorkoutHistory />)

    expect(screen.getByRole('heading', { level: 2, name: 'September 2026' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 2, name: 'August 2026' })).toBeInTheDocument()
    expect(screen.getAllByText('Push Day')).toHaveLength(2)
    expect(screen.getByText('Pull Day')).toBeInTheDocument()
    expect(screen.getByText('Legs')).toBeInTheDocument()
    expect(screen.getByText('Full Body')).toBeInTheDocument()
    expect(screen.getAllByText(/47 min/)).toHaveLength(1)
    expect(screen.getAllByText(/55 min/)).toHaveLength(1)
  })
})
