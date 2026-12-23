import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import type { MuscleGroup } from '@/entities/exercise/model/types'

import ExerciseOverview from './ExerciseOverview'

const groups: Record<MuscleGroup, string> = {
  chest: 'Chest',
  back: 'Back',
  shoulders: 'Shoulders',
  arms: 'Arms',
  core: 'Core',
  legs: 'Legs',
}

const copy = {
  overview: {
    eyebrow: 'Primary group',
    caption: 'The main load falls on this muscle group.',
  },
  metrics: {
    totalMuscles: 'Total muscles',
    primaryMuscles: 'Primary',
    groups: 'Groups',
  },
  groups,
}

describe('ExerciseOverview', () => {
  it('renders the primary group, caption and metrics', () => {
    render(
      <ExerciseOverview
        primaryGroup="legs"
        totalMuscles={13}
        primaryMusclesCount={5}
        groupsCount={3}
        copy={copy}
      />,
    )

    const overview = screen.getByRole('region', { name: 'Legs' })
    expect(screen.getByText('Primary group')).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 2, name: 'Legs' })).toBeInTheDocument()
    expect(screen.getByText('The main load falls on this muscle group.')).toBeInTheDocument()
    expect(screen.getByText('Total muscles')).toBeInTheDocument()
    expect(screen.getByText('13')).toBeInTheDocument()
    expect(overview.querySelectorAll('dd').length).toBe(3)
    expect(screen.getByText('5')).toBeInTheDocument()
    expect(screen.getByText('3')).toBeInTheDocument()
  })
})
