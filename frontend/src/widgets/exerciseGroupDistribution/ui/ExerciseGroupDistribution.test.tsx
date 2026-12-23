import { render, screen, within } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'

import type { MuscleGroupStat } from '@/entities/exercise/model/muscleDistribution'
import type { MuscleGroup } from '@/entities/exercise/model/types'

import ExerciseGroupDistribution from './ExerciseGroupDistribution'

const groups: Record<MuscleGroup, string> = {
  chest: 'Chest',
  back: 'Back',
  shoulders: 'Shoulders',
  arms: 'Arms',
  core: 'Core',
  legs: 'Legs',
}

const copy = {
  groupDistribution: {
    title: 'Distribution by group',
    caption: 'Contribution of muscle groups.',
  },
  groups,
}

const stats: MuscleGroupStat[] = [
  { group: 'legs', count: 10, percent: 90 },
  { group: 'core', count: 1, percent: 10 },
]

describe('ExerciseGroupDistribution', () => {
  it('renders each group with its count, percent and bar width', () => {
    const formatCount = vi.fn((count: number) => `${count} muscles`)

    render(<ExerciseGroupDistribution stats={stats} formatCount={formatCount} copy={copy} />)

    const region = screen.getByRole('region', { name: 'Distribution by group' })
    expect(within(region).getByText('Contribution of muscle groups.')).toBeInTheDocument()

    const items = within(region).getAllByRole('listitem')
    expect(items).toHaveLength(2)
    expect(within(items[0]).getByText('Legs')).toBeInTheDocument()
    expect(within(items[0]).getByText('10 muscles')).toBeInTheDocument()
    expect(within(items[0]).getByText('90%')).toBeInTheDocument()
    expect(within(items[0]).getByText('10 muscles').nextElementSibling).toHaveTextContent('90%')

    const firstTrack = items[0].querySelector('[aria-hidden="true"]')
    expect(firstTrack?.firstElementChild).toHaveStyle({ width: '90%' })

    expect(within(items[1]).getByText('Core')).toBeInTheDocument()
    expect(within(items[1]).getByText('1 muscles')).toBeInTheDocument()
    expect(within(items[1]).getByText('10%')).toBeInTheDocument()
    expect(formatCount).toHaveBeenNthCalledWith(1, 10)
    expect(formatCount).toHaveBeenNthCalledWith(2, 1)
  })
})
