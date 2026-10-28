import { render } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import ConfirmIcon from './ConfirmIcon'

describe('ConfirmIcon', () => {
  it('renders svg', () => {
    const { container } = render(<ConfirmIcon />)
    expect(container.querySelector('svg')).not.toBeNull()
  })
})
