import { render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import type { MuscleRoleStat } from '@/entities/exercise/model/muscleDistribution'
import type { MuscleGroup, MuscleRole } from '@/entities/exercise/model/types'

import ExerciseMuscles from './ExerciseMuscles'

const roles: Record<MuscleRole, string> = {
  agonist: 'Agonists',
  synergist: 'Synergists',
  stabilizer: 'Stabilizers',
  antagonist: 'Antagonists',
}

const groups: Record<MuscleGroup, string> = {
  chest: 'Chest',
  back: 'Back',
  shoulders: 'Shoulders',
  arms: 'Arms',
  core: 'Core',
  legs: 'Legs',
}

const copy = {
  muscles: {
    title: 'All muscles',
    caption: 'Muscles involved in the exercise, grouped by role.',
  },
  roles,
  groups,
}

const roleStats: MuscleRoleStat[] = [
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
    role: 'stabilizer',
    muscles: [
      { slug: 'erector-spinae', name: 'Erector spinae', group: 'back', role: 'stabilizer' },
    ],
    count: 1,
    percent: 33,
  },
]

describe('ExerciseMuscles', () => {
  it('renders the total badge and a role card with each muscle and group', () => {
    render(<ExerciseMuscles roleStats={roleStats} totalCountLabel="3 muscles" copy={copy} />)

    const region = screen.getByRole('region', { name: 'All muscles' })
    expect(within(region).getByText('3 muscles')).toBeInTheDocument()
    expect(
      within(region).getByText('Muscles involved in the exercise, grouped by role.'),
    ).toBeInTheDocument()

    const agonists = within(region).getByRole('region', { name: 'Agonists' })
    expect(within(agonists).getByText('2')).toBeInTheDocument()
    expect(within(agonists).getByText('Rectus femoris')).toBeInTheDocument()
    expect(within(agonists).getByText('Gluteus maximus')).toBeInTheDocument()
    expect(within(agonists).getAllByText('Legs')).toHaveLength(2)

    const stabilizers = within(region).getByRole('region', { name: 'Stabilizers' })
    expect(within(stabilizers).getByText('1')).toBeInTheDocument()
    expect(within(stabilizers).getByText('Erector spinae')).toBeInTheDocument()
    expect(within(stabilizers).getByText('Back')).toBeInTheDocument()
    expect(within(region).queryByRole('region', { name: 'Antagonists' })).not.toBeInTheDocument()
  })
})
