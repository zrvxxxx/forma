import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import WorkoutInfoModal from './WorkoutInfoModal'

describe('WorkoutInfoModal', () => {
  it('renders modal with title, date, close button and sections', () => {
    render(<WorkoutInfoModal />)

    const dialog = screen.getByRole('dialog')
    expect(dialog).toHaveAttribute('aria-modal', 'true')
    expect(screen.getByRole('heading', { level: 3, name: 'Push Day' })).toBeInTheDocument()
    expect(screen.getByText('Fri, Sep 12 · 47 min')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Close' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 4, name: 'Exercises' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 4, name: 'Next Session' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 4, name: 'Review' })).toBeInTheDocument()
    expect(screen.getByText('Bench Press')).toBeInTheDocument()
    expect(screen.getByText('80 kg × 10')).toBeInTheDocument()
  })
})
