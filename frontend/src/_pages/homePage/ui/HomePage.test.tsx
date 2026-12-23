import { render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'

vi.mock('@/widgets/homeNavigation', () => ({
  default: () => <div data-testid="home-navigation" />,
}))

import HomePage from './HomePage'

describe('HomePage', () => {
  it('renders the home navigation inside the page shell', () => {
    render(<HomePage />)

    expect(screen.getByRole('main')).toBeInTheDocument()
    expect(screen.getByTestId('home-navigation')).toBeInTheDocument()
  })
})
