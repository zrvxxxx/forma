import { useQueryClient } from '@tanstack/react-query'
import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import QueryProvider from './QueryProvider'

const Consumer = () => {
  const client = useQueryClient()

  return <span>{client ? 'has-client' : 'no-client'}</span>
}

describe('QueryProvider', () => {
  it('provides a query client to children', () => {
    render(
      <QueryProvider>
        <Consumer />
      </QueryProvider>,
    )

    expect(screen.getByText('has-client')).toBeInTheDocument()
  })
})
