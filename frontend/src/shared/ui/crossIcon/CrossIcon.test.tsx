import { render } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import CrossIcon from './CrossIcon'

describe('CrossIcon', () => {
  it('renders a decorative svg', () => {
    const { container } = render(<CrossIcon />)

    const svg = container.querySelector('svg')

    expect(svg).not.toBeNull()
    expect(svg).toHaveAttribute('aria-hidden', 'true')
  })
})
