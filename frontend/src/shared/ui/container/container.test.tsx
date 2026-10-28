import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import Container from './Container'

describe('Container', () => {
  it('renders children with default width', () => {
    render(
      <Container>
        <span>content</span>
      </Container>,
    )

    const container = screen.getByText('content').parentElement as HTMLElement
    expect(container).toHaveStyle('--container-width: 620px')
    expect(screen.getByText('content')).toBeInTheDocument()
  })

  it('renders children with custom width', () => {
    render(
      <Container width="100%">
        <span>content</span>
      </Container>,
    )

    const container = screen.getByText('content').parentElement as HTMLElement
    expect(container).toHaveStyle('--container-width: 100%')
  })
})
