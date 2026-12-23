import { render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'

import ExerciseCard from './ExerciseCard'

vi.mock('next/link', () => ({
  default: ({ children, ...props }: { children: React.ReactNode; href?: string }) => (
    <a {...props}>{children}</a>
  ),
}))

describe('ExerciseCard', () => {
  it('renders the exercise name as a link to its page with a chevron', () => {
    const { container } = render(<ExerciseCard exercise={{ slug: 'squat', name: 'Приседания' }} />)

    const link = screen.getByRole('link', { name: 'Приседания' })
    expect(link).toHaveAttribute('href', '/exercises/squat')
    expect(container.querySelector('svg')).not.toBeNull()
  })
})
