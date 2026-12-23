import { render, screen } from '@testing-library/react'
import { useForm } from 'react-hook-form'
import { describe, expect, it } from 'vitest'

import Counter from './Counter'

const Harness = ({ value }: { value?: string }) => {
  const { control } = useForm({ defaultValues: { note: value } })

  return <Counter control={control} name="note" />
}

describe('Counter', () => {
  it('shows the length of the current value', () => {
    render(<Harness value="abcd" />)

    expect(screen.getByText('4/500')).toBeInTheDocument()
  })

  it('shows zero for an empty value', () => {
    render(<Harness value="" />)

    expect(screen.getByText('0/500')).toBeInTheDocument()
  })

  it('shows zero when the value is undefined', () => {
    render(<Harness />)

    expect(screen.getByText('0/500')).toBeInTheDocument()
  })
})
