import { render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'

import type { WorkoutDetailsExercise } from '@/entities/workout/model/types'

import MuscleGroupChart from './MuscleGroupChart'

const translations: Record<string, string> = {
  muscleLoad: 'Muscle load',
  muscleLoadCaption: 'Distribution of load across muscle groups.',
  muscleLoadValue: 'Load',
  muscleLoadEmpty: 'No muscle load data',
  'muscleGroups.chest': 'Chest',
  'muscleGroups.back': 'Back',
  'muscleGroups.shoulders': 'Shoulders',
  'muscleGroups.arms': 'Arms',
  'muscleGroups.core': 'Core',
  'muscleGroups.legs': 'Legs',
}

vi.mock('next-intl', () => ({
  useTranslations: () => (key: string) => translations[key] ?? key,
}))

vi.mock('recharts', () => ({
  ResponsiveContainer: ({ children }: { children: React.ReactNode }) => (
    <div data-testid="responsive-container">{children}</div>
  ),
  RadarChart: ({ children }: { children: React.ReactNode }) => (
    <div data-testid="radar-chart">{children}</div>
  ),
  PolarGrid: () => null,
  PolarAngleAxis: ({ tickFormatter }: { tickFormatter?: (value: string) => string }) => (
    <div data-testid="angle-axis">{tickFormatter?.('chest')}</div>
  ),
  PolarRadiusAxis: () => null,
  Tooltip: ({
    labelFormatter,
    formatter,
  }: {
    labelFormatter?: (label: string) => string
    formatter?: (value: number) => [string, string]
  }) => {
    const [value, name] = formatter?.(25) ?? []

    return (
      <div
        data-testid="tooltip"
        data-label={labelFormatter?.('legs')}
        data-value={value}
        data-name={name}
      />
    )
  },
  Radar: ({ name, dataKey }: { name: string; dataKey: string }) => (
    <div data-testid="radar" data-name={name} data-key={dataKey} />
  ),
}))

const exercises: WorkoutDetailsExercise[] = [
  {
    id: 'ex-1',
    name: 'Squat',
    restType: 'base',
    restTime: 180,
    groups: [
      { group: 'legs', role: 'agonist' },
      { group: 'core', role: 'stabilizer' },
    ],
    sets: [{ id: 'set-1', weight: 60, repetitions: 10, restTime: null }],
  },
]

describe('MuscleGroupChart', () => {
  it('renders the radar chart when at least one muscle group has load', () => {
    render(<MuscleGroupChart exercises={exercises} />)

    expect(screen.getByRole('region', { name: 'Muscle load' })).toBeInTheDocument()
    expect(screen.getByText('Distribution of load across muscle groups.')).toBeInTheDocument()
    expect(screen.getByTestId('responsive-container')).toBeInTheDocument()
    expect(screen.getByTestId('radar-chart')).toBeInTheDocument()
    expect(screen.getByTestId('radar')).toHaveAttribute('data-name', 'Load')
    expect(screen.getByTestId('radar')).toHaveAttribute('data-key', 'value')
    expect(screen.getByTestId('angle-axis')).toHaveTextContent('Chest')
    expect(screen.getByTestId('tooltip')).toHaveAttribute('data-label', 'Legs')
    expect(screen.getByTestId('tooltip')).toHaveAttribute('data-value', '25%')
    expect(screen.getByTestId('tooltip')).toHaveAttribute('data-name', 'Load')
    expect(screen.queryByText('No muscle load data')).not.toBeInTheDocument()
  })

  it('renders the empty state when exercises have no muscle group load', () => {
    render(<MuscleGroupChart exercises={[]} />)

    expect(screen.getByText('No muscle load data')).toBeInTheDocument()
    expect(screen.queryByTestId('responsive-container')).not.toBeInTheDocument()
  })
})
