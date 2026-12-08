import type { Activity } from 'react-activity-calendar'

export type ExerciseSlug =
  | 'wide-pull-up'
  | 'medium-pull-up'
  | 'wide-push-up'
  | 'medium-push-up'
  | 'military-push-up'
  | 'diamond-push-up'
  | 'squat'
  | 'forward-lean-dip'
  | 'upright-dip'
  | 'goblet-squat'
  | 'kettlebell-romanian-deadlift'
  | 'dead-hang'
  | 'hand-gripper'
  | 'kettlebell-swing'
  | 'crunch'
  | 'plank'
  | 'jump-rope'

export interface ExerciseTypeOption {
  slug: ExerciseSlug
  nameRu: string
  nameEn: string
}

export type RestType = 'base' | 'custom'

export interface RawDiamondPushUpSet {
  weight: number | null
  repetitions: number | null
  restTime: number | null
}

export interface RawDiamondPushUpSession {
  date: string
  slug: ExerciseSlug
  restType: RestType
  restTime: number | null
  sets: RawDiamondPushUpSet[]
}

export interface DiamondPushUpSet {
  weight: number | null
  repetitions: number
  restTime: number | null
}

export interface DiamondPushUpSession {
  date: string
  restType: RestType
  restTime: number | null
  sets: DiamondPushUpSet[]
}

export interface ExerciseChartPoint {
  date: string
  totalRepetitions: number
  averageWeight: number
  efficiency: number
  timeSpent: number
}

export const MOCK_EXERCISE_TYPES: ExerciseTypeOption[] = [
  { slug: 'wide-pull-up', nameRu: 'Широкие подтягивания', nameEn: 'Wide pull-up' },
  { slug: 'medium-pull-up', nameRu: 'Средние подтягивания', nameEn: 'Medium pull-up' },
  { slug: 'wide-push-up', nameRu: 'Широкие отжимания', nameEn: 'Wide push-up' },
  { slug: 'medium-push-up', nameRu: 'Средние отжимания', nameEn: 'Medium push-up' },
  { slug: 'military-push-up', nameRu: 'Армейские отжимания', nameEn: 'Military push-up' },
  { slug: 'diamond-push-up', nameRu: 'Алмазные отжимания', nameEn: 'Diamond push-up' },
  { slug: 'squat', nameRu: 'Приседания', nameEn: 'Squat' },
  { slug: 'forward-lean-dip', nameRu: 'Брусья с наклоном вперёд', nameEn: 'Forward-lean dip' },
  { slug: 'upright-dip', nameRu: 'Брусья без наклона', nameEn: 'Upright dip' },
  { slug: 'goblet-squat', nameRu: 'Гоблет-приседания', nameEn: 'Goblet squat' },
  {
    slug: 'kettlebell-romanian-deadlift',
    nameRu: 'Румынская тяга гирей',
    nameEn: 'Kettlebell Romanian deadlift',
  },
  { slug: 'dead-hang', nameRu: 'Вис на турнике', nameEn: 'Dead hang' },
  { slug: 'hand-gripper', nameRu: 'Сжимание эспандера', nameEn: 'Hand gripper squeeze' },
  { slug: 'kettlebell-swing', nameRu: 'Махи гирей', nameEn: 'Kettlebell swing' },
  { slug: 'crunch', nameRu: 'Скручивания', nameEn: 'Crunch' },
  { slug: 'plank', nameRu: 'Планка', nameEn: 'Plank' },
  { slug: 'jump-rope', nameRu: 'Прыжки на скакалке', nameEn: 'Jump rope' },
]

export const MOCK_ACTIVITY: Activity[] = [
  { date: '2025-12-01', count: 0, level: 0 },
  { date: '2025-12-03', count: 1, level: 1 },
  { date: '2025-12-08', count: 2, level: 2 },
  { date: '2025-12-15', count: 1, level: 1 },
  { date: '2025-12-22', count: 3, level: 3 },
  { date: '2025-12-29', count: 2, level: 2 },
  { date: '2026-01-05', count: 4, level: 4 },
  { date: '2026-01-09', count: 1, level: 1 },
  { date: '2026-01-14', count: 2, level: 2 },
  { date: '2026-01-21', count: 3, level: 3 },
  { date: '2026-01-28', count: 1, level: 1 },
  { date: '2026-02-04', count: 2, level: 2 },
  { date: '2026-02-07', count: 4, level: 4 },
  { date: '2026-02-11', count: 2, level: 2 },
  { date: '2026-02-18', count: 1, level: 1 },
  { date: '2026-02-25', count: 3, level: 3 },
  { date: '2026-03-04', count: 3, level: 3 },
  { date: '2026-03-07', count: 4, level: 4 },
  { date: '2026-03-12', count: 2, level: 2 },
  { date: '2026-03-19', count: 1, level: 1 },
  { date: '2026-03-26', count: 3, level: 3 },
  { date: '2026-04-02', count: 2, level: 2 },
  { date: '2026-04-04', count: 4, level: 4 },
  { date: '2026-04-09', count: 1, level: 1 },
  { date: '2026-04-16', count: 2, level: 2 },
  { date: '2026-04-23', count: 3, level: 3 },
  { date: '2026-04-30', count: 1, level: 1 },
  { date: '2026-05-02', count: 4, level: 4 },
  { date: '2026-05-07', count: 2, level: 2 },
  { date: '2026-05-14', count: 3, level: 3 },
  { date: '2026-05-21', count: 1, level: 1 },
  { date: '2026-05-28', count: 2, level: 2 },
  { date: '2026-06-04', count: 1, level: 1 },
  { date: '2026-06-06', count: 4, level: 4 },
  { date: '2026-06-11', count: 2, level: 2 },
  { date: '2026-06-18', count: 3, level: 3 },
  { date: '2026-06-25', count: 1, level: 1 },
  { date: '2026-07-02', count: 2, level: 2 },
  { date: '2026-07-04', count: 4, level: 4 },
  { date: '2026-07-09', count: 1, level: 1 },
  { date: '2026-07-16', count: 3, level: 3 },
  { date: '2026-07-23', count: 2, level: 2 },
  { date: '2026-07-30', count: 1, level: 1 },
  { date: '2026-08-06', count: 2, level: 2 },
  { date: '2026-08-08', count: 4, level: 4 },
  { date: '2026-08-13', count: 1, level: 1 },
  { date: '2026-08-20', count: 3, level: 3 },
  { date: '2026-08-27', count: 2, level: 2 },
  { date: '2026-09-03', count: 1, level: 1 },
  { date: '2026-09-05', count: 4, level: 4 },
  { date: '2026-09-10', count: 2, level: 2 },
  { date: '2026-09-17', count: 3, level: 3 },
  { date: '2026-09-24', count: 1, level: 1 },
  { date: '2026-10-01', count: 2, level: 2 },
  { date: '2026-10-08', count: 1, level: 1 },
  { date: '2026-10-10', count: 4, level: 4 },
  { date: '2026-10-15', count: 3, level: 3 },
  { date: '2026-10-22', count: 2, level: 2 },
  { date: '2026-10-29', count: 1, level: 1 },
  { date: '2026-11-05', count: 2, level: 2 },
  { date: '2026-11-07', count: 4, level: 4 },
  { date: '2026-11-12', count: 3, level: 3 },
  { date: '2026-11-19', count: 1, level: 1 },
  { date: '2026-11-26', count: 2, level: 2 },
  { date: '2026-12-03', count: 3, level: 3 },
  { date: '2026-12-05', count: 4, level: 4 },
  { date: '2026-12-06', count: 0, level: 0 },
]

export const MOCK_ACTIVITY_LEVELS: Activity[] = MOCK_ACTIVITY.map((activity) => ({
  ...activity,
  level: activity.count > 0 ? 1 : 0,
}))

export const MOCK_DIAMOND_PUSH_UP_SESSIONS: RawDiamondPushUpSession[] = [
  {
    date: '2026-11-02',
    slug: 'diamond-push-up',
    restType: 'base',
    restTime: 90,
    sets: [
      { weight: 10, repetitions: 12, restTime: null },
      { weight: 12.5, repetitions: 10, restTime: null },
      { weight: 12.5, repetitions: 8, restTime: null },
    ],
  },
  {
    date: '2026-11-05',
    slug: 'diamond-push-up',
    restType: 'custom',
    restTime: null,
    sets: [
      { weight: 10, repetitions: 14, restTime: 75 },
      { weight: 12.5, repetitions: 12, restTime: 75 },
      { weight: 15, repetitions: 10, restTime: 75 },
    ],
  },
  {
    date: '2026-11-09',
    slug: 'diamond-push-up',
    restType: 'base',
    restTime: 90,
    sets: [
      { weight: 12.5, repetitions: 12, restTime: null },
      { weight: 15, repetitions: 10, restTime: null },
      { weight: 15, repetitions: 8, restTime: null },
      { weight: 15, repetitions: 6, restTime: null },
    ],
  },
  {
    date: '2026-11-12',
    slug: 'diamond-push-up',
    restType: 'custom',
    restTime: null,
    sets: [
      { weight: 15, repetitions: 10, restTime: 60 },
      { weight: 15, repetitions: 10, restTime: 60 },
      { weight: 17.5, repetitions: 8, restTime: 60 },
    ],
  },
  {
    date: '2026-11-16',
    slug: 'diamond-push-up',
    restType: 'base',
    restTime: 90,
    sets: [
      { weight: 15, repetitions: 12, restTime: null },
      { weight: 17.5, repetitions: 10, restTime: null },
      { weight: 20, repetitions: 8, restTime: null },
    ],
  },
  {
    date: '2026-11-19',
    slug: 'diamond-push-up',
    restType: 'custom',
    restTime: null,
    sets: [
      { weight: 17.5, repetitions: 10, restTime: 75 },
      { weight: 20, repetitions: 8, restTime: 75 },
      { weight: 20, repetitions: 8, restTime: 75 },
      { weight: 20, repetitions: 6, restTime: 75 },
    ],
  },
  {
    date: '2026-11-23',
    slug: 'diamond-push-up',
    restType: 'custom',
    restTime: null,
    sets: [
      { weight: 20, repetitions: 10, restTime: 90 },
      { weight: 20, repetitions: 8, restTime: 90 },
      { weight: 22.5, repetitions: 6, restTime: 90 },
    ],
  },
  {
    date: '2026-11-26',
    slug: 'diamond-push-up',
    restType: 'custom',
    restTime: null,
    sets: [
      { weight: 20, repetitions: 12, restTime: 60 },
      { weight: 22.5, repetitions: 10, restTime: 60 },
      { weight: 25, repetitions: 8, restTime: 60 },
      { weight: 25, repetitions: 6, restTime: 60 },
    ],
  },
  {
    date: '2026-11-30',
    slug: 'diamond-push-up',
    restType: 'base',
    restTime: 90,
    sets: [
      { weight: 22.5, repetitions: 10, restTime: null },
      { weight: 25, repetitions: 8, restTime: null },
      { weight: 25, repetitions: 8, restTime: null },
    ],
  },
]

export const normalizeDiamondPushUpSessions = (
  rawSessions: RawDiamondPushUpSession[],
): DiamondPushUpSession[] =>
  rawSessions
    .filter((session) => session.slug === 'diamond-push-up')
    .map((session) => ({
      date: session.date,
      restType: session.restType,
      restTime: session.restTime,
      sets: session.sets.map((set) => ({
        weight: set.weight,
        repetitions: set.repetitions ?? 0,
        restTime: set.restTime,
      })),
    }))

const SECONDS_PER_REPETITION = 3

export const getExerciseChartData = (
  sessions: DiamondPushUpSession[],
): ExerciseChartPoint[] => {
  const chartSessions = sessions.map(({ date, restType, restTime, sets }) => {
    const totalRepetitions = sets.reduce((sum, set) => sum + set.repetitions, 0)
    const totalVolume = sets.reduce((sum, set) => sum + (set.weight ?? 0) * set.repetitions, 0)
    const totalRestTime =
      restType === 'base'
        ? (restTime ?? 0) * sets.length
        : sets.reduce((sum, set) => sum + (set.restTime ?? 0), 0)
    const timeSpentSeconds = totalRestTime + totalRepetitions * SECONDS_PER_REPETITION
    const averageWeight = totalRepetitions > 0 ? totalVolume / totalRepetitions : 0
    const efficiencyRaw = timeSpentSeconds > 0 ? totalVolume / timeSpentSeconds : 0

    return {
      date,
      totalRepetitions,
      averageWeight: Math.round(averageWeight * 10) / 10,
      timeSpent: Math.round((timeSpentSeconds / 60) * 10) / 10,
      efficiencyRaw,
    }
  })

  const maxEfficiency = Math.max(...chartSessions.map((session) => session.efficiencyRaw), 1)

  return chartSessions
    .sort((first, second) => first.date.localeCompare(second.date))
    .map(({ efficiencyRaw, ...session }) => ({
      ...session,
      efficiency: Math.round((efficiencyRaw / maxEfficiency) * 100),
    }))
}
