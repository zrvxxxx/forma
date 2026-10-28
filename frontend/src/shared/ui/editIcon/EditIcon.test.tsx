import { render } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import EditIcon from './EditIcon'

describe('EditIcon', () => {
  it('renders svg', () => {
    const { container } = render(<EditIcon />)
    expect(container.querySelector('svg')).not.toBeNull()
  })
})
