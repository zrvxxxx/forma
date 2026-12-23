import type { CSSProperties } from 'react'

import type { MuscleRole } from '@/entities/exercise/model/types'

export const MUSCLE_ROLE_COLORS: Record<MuscleRole, string> = {
  agonist: 'var(--color-accent)',
  synergist: 'var(--color-success)',
  stabilizer: '#60a5fa',
  antagonist: '#f59e0b',
}

export const getMuscleRoleStyle = (role: MuscleRole) =>
  ({
    '--role-color': MUSCLE_ROLE_COLORS[role],
  }) as CSSProperties
