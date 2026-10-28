import { render } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import ArrowLeftIcon from './ArrowLeftIcon'

describe('ArrowLeftIcon', () => {
  it('renders svg', () => {
    const { container } = render(<ArrowLeftIcon />)
    expect(container.querySelector('svg')).not.toBeNull()
  })
})
