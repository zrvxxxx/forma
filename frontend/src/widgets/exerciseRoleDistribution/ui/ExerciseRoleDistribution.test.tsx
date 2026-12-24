import { render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import type { MuscleRoleStat } from '@/entities/exercise/model/muscleDistribution'
import type { MuscleRole } from '@/entities/exercise/model/types'

import ExerciseRoleDistribution from './ExerciseRoleDistribution'

const roles: Record<MuscleRole, string> = {
  agonist: 'Agonists',
  synergist: 'Synergists',
  stabilizer: 'Stabilizers',
  antagonist: 'Antagonists',
}

const copy = {
  roleDistribution: {
    title: 'Muscle roles',
    caption: 'Exercise composition by muscle role.',
    chartLabel: 'Distribution of muscles by role',
    totalLabel: 'total',
  },
  roles,
}

const stats: MuscleRoleStat[] = [
  {
    role: 'agonist',
    muscles: [
      { slug: 'rectus-femoris', name: 'Rectus femoris', group: 'legs', role: 'agonist' },
      { slug: 'gluteus-maximus', name: 'Gluteus maximus', group: 'legs', role: 'agonist' },
    ],
    count: 2,
    percent: 67,
  },
  {
    role: 'synergist',
    muscles: [
      { slug: 'adductor-magnus', name: 'Adductor magnus', group: 'legs', role: 'synergist' },
    ],
    count: 1,
    percent: 33,
  },
]

describe('ExerciseRoleDistribution', () => {
  it('renders the donut total and legend for each role', () => {
    render(<ExerciseRoleDistribution stats={stats} totalMuscles={3} copy={copy} />)

    const region = screen.getByRole('region', { name: 'Muscle roles' })
    expect(within(region).getByText('Exercise composition by muscle role.')).toBeInTheDocument()

    const chart = within(region).getByRole('img', { name: 'Distribution of muscles by role' })
    expect(chart.style.background).toBe(
      'conic-gradient(var(--color-accent) 0% 66.66666666666666%, var(--color-success) 66.66666666666666% 100%)',
    )
    expect(within(chart).getByText('3')).toBeInTheDocument()
    expect(within(chart).getByText('total')).toBeInTheDocument()

    const items = within(region).getAllByRole('listitem')
    expect(items).toHaveLength(2)
    expect(within(items[0]).getByText('Agonists')).toBeInTheDocument()
    expect(within(items[0]).getByText('2')).toBeInTheDocument()
    expect(within(items[0]).getByText('67%')).toBeInTheDocument()
    expect(items[0].style.getPropertyValue('--role-color')).toBe('var(--color-accent)')

    expect(within(items[1]).getByText('Synergists')).toBeInTheDocument()
    expect(within(items[1]).getByText('1')).toBeInTheDocument()
    expect(within(items[1]).getByText('33%')).toBeInTheDocument()
  })

  it('renders without a donut background when there are no role stats', () => {
    render(<ExerciseRoleDistribution stats={[]} totalMuscles={0} copy={copy} />)

    const chart = screen.getByRole('img', { name: 'Distribution of muscles by role' })
    expect(chart.style.background).toBe('')
    expect(screen.queryAllByRole('listitem')).toHaveLength(0)
  })
})
