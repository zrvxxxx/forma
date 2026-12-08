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
