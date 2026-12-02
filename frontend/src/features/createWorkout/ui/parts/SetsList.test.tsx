import { render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'

import type { Set } from '@/entities/set/model/types'

import SetsList from './SetsList'

vi.mock('@/entities/set/ui/SetInput', () => ({
  default: ({
    index,
    restTime,
    timeMode,
  }: {
    index: number
    restTime?: string
    timeMode: string
  }) => (
    <div
      data-testid="set-input"
      data-index={index}
      data-rest={restTime ?? ''}
      data-mode={timeMode}
    />
  ),
}))

const sets: Set[] = [
  { id: 'a', repetitions: 10, weight: 60, isConfirmed: true, restTime: '01:00' },
  { id: 'b', repetitions: 8, weight: 70, isConfirmed: true },
]

describe('SetsList', () => {
  it('renders a set input per set with the matching rest mode', () => {
    render(
      <SetsList
        sets={sets}
        exerciseIndex={3}
        setIsModalActive={vi.fn()}
        addSetValues={vi.fn()}
        deleteSet={vi.fn()}
      />,
    )

    const inputs = screen.getAllByTestId('set-input')

    expect(inputs).toHaveLength(2)
    expect(inputs[0]).toHaveAttribute('data-index', '0')
    expect(inputs[0]).toHaveAttribute('data-rest', '01:00')
    expect(inputs[0]).toHaveAttribute('data-mode', 'custom')
    expect(inputs[1]).toHaveAttribute('data-index', '1')
    expect(inputs[1]).toHaveAttribute('data-mode', 'base')
  })
})
