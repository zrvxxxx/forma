import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import Empty from './Empty'

describe('Empty', () => {
  it('renders the given text', () => {
    render(<Empty text="Nothing here" />)

    expect(screen.getByText('Nothing here')).toBeInTheDocument()
  })
})
