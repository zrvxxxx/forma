import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'

import SearchInput from './SearchInput'

const renderSearchInput = (value = '', onChange = vi.fn()) =>
  render(
    <SearchInput
      value={value}
      onChange={onChange}
      placeholder="Search exercises"
      clearLabel="Clear search"
    />,
  )

describe('SearchInput', () => {
  it('renders the search field with an accessible label', () => {
    renderSearchInput()

    expect(screen.getByRole('searchbox', { name: 'Search exercises' })).toBeInTheDocument()
  })

  it('reports entered search text', () => {
    const onChange = vi.fn()
    renderSearchInput('', onChange)

    fireEvent.change(screen.getByRole('searchbox', { name: 'Search exercises' }), {
      target: { value: 'squat' },
    })

    expect(onChange).toHaveBeenCalledWith('squat')
  })

  it('shows a clear button only when there is search text', () => {
    const onChange = vi.fn()
    renderSearchInput('squat', onChange)

    fireEvent.click(screen.getByRole('button', { name: 'Clear search' }))

    expect(onChange).toHaveBeenCalledWith('')
  })

  it('does not show the clear button for an empty search', () => {
    renderSearchInput()

    expect(screen.queryByRole('button', { name: 'Clear search' })).not.toBeInTheDocument()
  })
})
