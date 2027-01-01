import { fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useState } from 'react'
import { describe, expect, it, vi } from 'vitest'

import SearchableSelect, { type SearchableSelectOption } from './SearchableSelect'

const options: SearchableSelectOption[] = [
  { value: 'squat', label: 'Squat' },
  { value: 'bench', label: 'Bench press' },
  { value: 'plank', label: 'Plank' },
]

const SearchableSelectHarness = ({
  initialValue = '',
  onChange = vi.fn(),
}: {
  initialValue?: string
  onChange?: (value: string) => void
}) => {
  const [value, setValue] = useState(initialValue)

  return (
    <SearchableSelect
      options={options}
      value={value}
      onChange={(nextValue) => {
        setValue(nextValue)
        onChange(nextValue)
      }}
      placeholder="Select exercise"
      searchPlaceholder="Search exercises"
      clearSearchLabel="Clear search"
      emptyText="Nothing found"
      ariaLabel="Exercise"
    />
  )
}

describe('SearchableSelect', () => {
  it('shows the placeholder while closed and opens options on focus', async () => {
    const user = userEvent.setup()
    render(<SearchableSelectHarness />)

    const combobox = screen.getByRole('combobox', { name: 'Exercise' })
    expect(combobox).toHaveValue('')
    expect(combobox).toHaveAttribute('placeholder', 'Select exercise')
    expect(screen.queryByRole('option')).not.toBeInTheDocument()

    await user.click(combobox)

    expect(combobox).toHaveAttribute('placeholder', 'Search exercises')
    expect(screen.getByRole('option', { name: 'Squat' })).toBeInTheDocument()
    expect(screen.getByRole('option', { name: 'Bench press' })).toBeInTheDocument()
    expect(screen.getByRole('option', { name: 'Plank' })).toBeInTheDocument()
  })

  it('filters options as the user types and shows the empty state', async () => {
    const user = userEvent.setup()
    render(<SearchableSelectHarness />)

    const combobox = screen.getByRole('combobox', { name: 'Exercise' })
    await user.type(combobox, 'bench')

    expect(screen.getByRole('option', { name: 'Bench press' })).toBeInTheDocument()
    expect(screen.queryByRole('option', { name: 'Squat' })).not.toBeInTheDocument()

    await user.clear(combobox)
    await user.type(combobox, 'deadlift')

    expect(screen.queryByRole('listbox')).not.toBeInTheDocument()
    expect(screen.getByRole('status')).toHaveTextContent('Nothing found')
  })

  it('clears the search query without closing the menu', async () => {
    const user = userEvent.setup()
    render(<SearchableSelectHarness />)

    await user.type(screen.getByRole('combobox', { name: 'Exercise' }), 'bench')
    await user.click(screen.getByRole('button', { name: 'Clear search' }))

    expect(screen.getByRole('combobox', { name: 'Exercise' })).toHaveValue('')
    expect(screen.getByRole('option', { name: 'Squat' })).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Clear search' })).not.toBeInTheDocument()
  })

  it('reports the selected value and shows its label after closing', async () => {
    const user = userEvent.setup()
    const onChange = vi.fn()
    render(<SearchableSelectHarness onChange={onChange} />)

    const combobox = screen.getByRole('combobox', { name: 'Exercise' })
    await user.click(combobox)
    await user.click(screen.getByRole('option', { name: 'Bench press' }))

    expect(onChange).toHaveBeenCalledWith('bench')
    expect(combobox).toHaveValue('Bench press')
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument()
  })

  it('supports keyboard navigation and selection', async () => {
    const user = userEvent.setup()
    const onChange = vi.fn()
    render(<SearchableSelectHarness initialValue="squat" onChange={onChange} />)

    const combobox = screen.getByRole('combobox', { name: 'Exercise' })
    await user.click(combobox)
    fireEvent.keyDown(combobox, { key: 'ArrowDown' })
    fireEvent.keyDown(combobox, { key: 'Enter' })

    expect(onChange).toHaveBeenCalledWith('bench')
    expect(combobox).toHaveValue('Bench press')
  })

  it('closes the menu on Escape and on an outside click', async () => {
    const user = userEvent.setup()
    render(
      <>
        <SearchableSelectHarness />
        <button type="button">Outside</button>
      </>,
    )

    const combobox = screen.getByRole('combobox', { name: 'Exercise' })
    await user.click(combobox)
    fireEvent.keyDown(combobox, { key: 'Escape' })
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument()

    await user.click(combobox)
    await user.click(screen.getByRole('button', { name: 'Outside' }))
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument()
  })
})
