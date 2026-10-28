import { render } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import ErrorIcon from './ErrorIcon'

describe('ErrorIcon', () => {
  it('renders span with svg', () => {
    const { container } = render(<ErrorIcon />)
    expect(container.querySelector('span')).not.toBeNull()
    expect(container.querySelector('svg')).not.toBeNull()
  })
})
