import { render } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import PlusSvg from './PlusSvg'

describe('PlusSvg', () => {
  it('renders svg with default size', () => {
    const { container } = render(<PlusSvg />)

    const svg = container.querySelector('svg') as SVGSVGElement
    expect(svg).not.toBeNull()
    expect(svg.getAttribute('width')).toBe('18')
    expect(svg.getAttribute('height')).toBe('18')
  })

  it('renders svg with custom size', () => {
    const { container } = render(<PlusSvg width={24} height={24} />)

    const svg = container.querySelector('svg') as SVGSVGElement
    expect(svg).not.toBeNull()
    expect(svg.getAttribute('width')).toBe('24')
    expect(svg.getAttribute('height')).toBe('24')
  })
})
