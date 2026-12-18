export type RestType = 'base' | 'custom'

export interface ExerciseHistorySet {
  weight: number | null
  repetitions: number | null
  restTime: number | null
}

export interface ExerciseHistorySession {
  date: string
  restType: RestType
  restTime: number | null
  name: string | null
  sets: ExerciseHistorySet[]
}

export interface NormalizedExerciseHistorySet {
  weight: number | null
  repetitions: number
  restTime: number | null
}

export interface NormalizedExerciseHistorySession {
  date: string
  restType: RestType
  restTime: number | null
  sets: NormalizedExerciseHistorySet[]
}

export interface ExerciseChartPoint {
  date: string
  totalRepetitions: number
  averageWeight: number
  efficiency: number
  timeSpent: number
}

export interface ExerciseChartData {
  points: ExerciseChartPoint[]
  hasWeight: boolean
  hasRepetitions: boolean
}

export type Weekday =
  'monday' | 'tuesday' | 'wednesday' | 'thursday' | 'friday' | 'saturday' | 'sunday'

export const WEEKDAYS: Weekday[] = [
  'monday',
  'tuesday',
  'wednesday',
  'thursday',
  'friday',
  'saturday',
  'sunday',
]

const WEEKDAY_BY_INDEX: Weekday[] = [
  'sunday',
  'monday',
  'tuesday',
  'wednesday',
  'thursday',
  'friday',
  'saturday',
]

export const getWeekdayFromIsoDate = (isoDate: string): Weekday => {
  const [year, month, day] = isoDate.split('-').map(Number)

  return WEEKDAY_BY_INDEX[new Date(Date.UTC(year, month - 1, day)).getUTCDay()]
}

export const getExerciseHistoryWorkoutNames = (sessions: ExerciseHistorySession[]): string[] => {
  const names = new Set<string>()

  for (const session of sessions) {
    if (session.name) {
      names.add(session.name)
    }
  }

  return [...names].sort((first, second) => first.localeCompare(second))
}

export const filterExerciseHistoryByWorkoutName = (
  sessions: ExerciseHistorySession[],
  name: string | null,
): ExerciseHistorySession[] => {
  if (!name) {
    return sessions
  }

  return sessions.filter((session) => session.name === name)
}

export const filterExerciseHistoryByWeekdays = (
  sessions: ExerciseHistorySession[],
  weekdays: ReadonlySet<Weekday>,
): ExerciseHistorySession[] => {
  if (weekdays.size === 0) {
    return sessions
  }

  return sessions.filter((session) => weekdays.has(getWeekdayFromIsoDate(session.date)))
}

export const normalizeExerciseHistorySessions = (
  sessions: ExerciseHistorySession[],
): NormalizedExerciseHistorySession[] =>
  sessions.map((session) => ({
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
  sessions: NormalizedExerciseHistorySession[],
): ExerciseChartData => {
  const hasWeight = sessions.some((session) => session.sets.some((set) => (set.weight ?? 0) > 0))
  const hasRepetitions = sessions.some((session) => session.sets.some((set) => set.repetitions > 0))

  const chartSessions = sessions.map(({ date, restType, restTime, sets }) => {
    const sessionHasWeight = sets.some((set) => (set.weight ?? 0) > 0)
    const totalRepetitions = sets.reduce((sum, set) => sum + set.repetitions, 0)
    const totalWeight = sets.reduce((sum, set) => sum + (set.weight ?? 0), 0)
    const totalVolume = sets.reduce((sum, set) => sum + (set.weight ?? 0) * set.repetitions, 0)
    const totalRestTime =
      restType === 'base'
        ? (restTime ?? 0) * sets.length
        : sets.reduce((sum, set) => sum + (set.restTime ?? 0), 0)
    const timeSpentSeconds = totalRestTime + totalRepetitions * SECONDS_PER_REPETITION
    let averageWeight = 0

    if (totalRepetitions > 0) {
      averageWeight = totalVolume / totalRepetitions
    } else if (sets.length > 0) {
      averageWeight = totalWeight / sets.length
    }

    let effort = 0

    if (totalRepetitions > 0) {
      effort = sessionHasWeight ? totalVolume : totalRepetitions
    } else if (sessionHasWeight) {
      effort = totalWeight
    }

    const efficiencyRaw = timeSpentSeconds > 0 ? effort / timeSpentSeconds : 0

    return {
      date,
      totalRepetitions,
      averageWeight: Math.round(averageWeight * 10) / 10,
      timeSpent: Math.round((timeSpentSeconds / 60) * 10) / 10,
      efficiencyRaw,
    }
  })

  const maxEfficiency = Math.max(...chartSessions.map((session) => session.efficiencyRaw), 1)

  return {
    points: chartSessions
      .sort((first, second) => first.date.localeCompare(second.date))
      .map(({ efficiencyRaw, ...session }) => ({
        ...session,
        efficiency: Math.round((efficiencyRaw / maxEfficiency) * 100),
      })),
    hasWeight,
    hasRepetitions,
  }
}
