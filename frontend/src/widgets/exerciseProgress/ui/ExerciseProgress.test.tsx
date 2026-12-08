import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'

vi.mock('./parts/ExerciseSelect', () => ({
  default: ({
    value,
    onChange,
  }: {
    value: string
    onChange: (value: string) => void
  }) => (
    <button type="button" onClick={() => onChange('squat')}>
      {value || 'no exercise'}
    </button>
  ),
}))

vi.mock('./parts/ExerciseStatsChart', () => ({
  default: ({ slug }: { slug: string }) => (
    <div data-testid="chart">{slug || 'no exercise'}</div>
  ),
}))

import ExerciseProgress from './ExerciseProgress'

describe('ExerciseProgress', () => {
  it('passes the selected exercise slug to the statistics chart', () => {
    render(<ExerciseProgress />)

    expect(screen.getByTestId('chart')).toHaveTextContent('no exercise')

    fireEvent.click(screen.getByRole('button', { name: 'no exercise' }))

    expect(screen.getByTestId('chart')).toHaveTextContent('squat')
    expect(screen.getByRole('button', { name: 'squat' })).toBeInTheDocument()
  })
})
