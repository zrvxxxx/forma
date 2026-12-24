import { describe, expect, it } from 'vitest'

import type {
  ExerciseHistorySession,
  NormalizedExerciseHistorySession,
  Weekday,
} from './exerciseChartData'
import {
  filterExerciseHistoryByWeekdays,
  filterExerciseHistoryByWorkoutName,
  getExerciseChartData,
  getExerciseHistoryWorkoutNames,
  getWeekdayFromIsoDate,
  normalizeExerciseHistorySessions,
} from './exerciseChartData'

const makeSet = (weight: number | null, repetitions: number, restTime: number | null = 60) => ({
  weight,
  repetitions,
  restTime,
})

const makeSession = (
  overrides: Partial<NormalizedExerciseHistorySession> = {},
): NormalizedExerciseHistorySession => ({
  date: '2026-01-01',
  restType: 'base',
  restTime: 60,
  sets: [],
  ...overrides,
})

const makeHistorySession = (
  name: string | null,
  overrides: Partial<ExerciseHistorySession> = {},
): ExerciseHistorySession => ({
  date: '2026-01-01',
  restType: 'base',
  restTime: 60,
  name,
  sets: [],
  ...overrides,
})

describe('getExerciseHistoryWorkoutNames', () => {
  it('returns unique workout names sorted alphabetically and excludes missing names', () => {
    const sessions = [
      makeHistorySession('Push day'),
      makeHistorySession(null),
      makeHistorySession('Leg day'),
      makeHistorySession('Push day'),
    ]

    expect(getExerciseHistoryWorkoutNames(sessions)).toEqual(['Leg day', 'Push day'])
  })
})

describe('filterExerciseHistoryByWorkoutName', () => {
  const sessions = [
    makeHistorySession('Push day', { date: '2026-01-02' }),
    makeHistorySession(null, { date: '2026-01-03' }),
    makeHistorySession('Leg day', { date: '2026-01-01' }),
  ]

  it('returns all sessions when no workout name is selected', () => {
    expect(filterExerciseHistoryByWorkoutName(sessions, '')).toBe(sessions)
  })

  it('returns only sessions with the selected workout name', () => {
    expect(filterExerciseHistoryByWorkoutName(sessions, 'Push day')).toEqual([sessions[0]])
  })
})

describe('getWeekdayFromIsoDate', () => {
  it('determines the weekday from a calendar date in UTC', () => {
    expect(getWeekdayFromIsoDate('2026-01-05')).toBe('monday')
    expect(getWeekdayFromIsoDate('2026-01-04')).toBe('sunday')
  })
})

describe('filterExerciseHistoryByWeekdays', () => {
  const sessions = [
    makeHistorySession('Leg day', { date: '2026-01-05' }),
    makeHistorySession('Push day', { date: '2026-01-06' }),
    makeHistorySession('Leg day', { date: '2026-01-12' }),
  ]

  it('returns all sessions when no weekdays are selected', () => {
    expect(filterExerciseHistoryByWeekdays(sessions, new Set())).toBe(sessions)
  })

  it('returns sessions that fall on any selected weekday', () => {
    const weekdays = new Set<Weekday>(['monday', 'tuesday'])

    expect(filterExerciseHistoryByWeekdays(sessions, weekdays)).toEqual([
      sessions[0],
      sessions[1],
      sessions[2],
    ])
    expect(filterExerciseHistoryByWeekdays(sessions, new Set<Weekday>(['monday']))).toEqual([
      sessions[0],
      sessions[2],
    ])
  })
})

describe('normalizeExerciseHistorySessions', () => {
  it('converts missing repetitions to zero and preserves other fields', () => {
    const sessions: ExerciseHistorySession[] = [
      {
        date: '2026-02-01',
        restType: 'custom',
        restTime: null,
        name: null,
        sets: [{ weight: null, repetitions: null, restTime: 20 }],
      },
    ]

    expect(normalizeExerciseHistorySessions(sessions)).toEqual([
      {
        date: '2026-02-01',
        restType: 'custom',
        restTime: null,
        sets: [{ weight: null, repetitions: 0, restTime: 20 }],
      },
    ])
  })
})

describe('getExerciseChartData', () => {
  it('returns empty chart data for an empty history', () => {
    expect(getExerciseChartData([])).toEqual({
      points: [],
      hasWeight: false,
      hasRepetitions: false,
    })
  })

  it('builds weighted points, sorts them by date and normalizes efficiency', () => {
    const sessions = [
      makeSession({
        date: '2026-01-02',
        restType: 'base',
        restTime: 60,
        sets: [makeSet(50, 10), makeSet(60, 5)],
      }),
      makeSession({
        date: '2026-01-01',
        restType: 'base',
        restTime: 30,
        sets: [makeSet(40, 10)],
      }),
    ]

    expect(getExerciseChartData(sessions)).toEqual({
      points: [
        {
          date: '2026-01-01',
          totalRepetitions: 10,
          averageWeight: 40,
          timeSpent: 1,
          efficiency: 100,
        },
        {
          date: '2026-01-02',
          totalRepetitions: 15,
          averageWeight: 53.3,
          timeSpent: 2.8,
          efficiency: 73,
        },
      ],
      hasWeight: true,
      hasRepetitions: true,
    })
  })

  it('uses per-set rest for custom rest sessions', () => {
    const [point] = getExerciseChartData([
      makeSession({
        restType: 'custom',
        restTime: 999,
        sets: [makeSet(null, 5, 20), makeSet(null, 5, 30)],
      }),
    ]).points

    expect(point).toEqual({
      date: '2026-01-01',
      totalRepetitions: 10,
      averageWeight: 0,
      timeSpent: 1.3,
      efficiency: 13,
    })
  })

  it('calculates efficiency from total weight when there are no repetitions', () => {
    const result = getExerciseChartData([
      makeSession({
        restType: 'base',
        restTime: 45,
        sets: [makeSet(50, 0), makeSet(70, 0)],
      }),
    ])

    expect(result).toEqual({
      points: [
        {
          date: '2026-01-01',
          totalRepetitions: 0,
          averageWeight: 60,
          timeSpent: 1.5,
          efficiency: 100,
        },
      ],
      hasWeight: true,
      hasRepetitions: false,
    })
  })

  it('calculates bodyweight efficiency from repetitions when weight is absent', () => {
    const result = getExerciseChartData([
      makeSession({
        restType: 'base',
        restTime: 60,
        sets: [makeSet(null, 20)],
      }),
    ])

    expect(result).toEqual({
      points: [
        {
          date: '2026-01-01',
          totalRepetitions: 20,
          averageWeight: 0,
          timeSpent: 2,
          efficiency: 17,
        },
      ],
      hasWeight: false,
      hasRepetitions: true,
    })
  })

  it('keeps zero efficiency when neither weight nor repetitions exist', () => {
    const result = getExerciseChartData([
      makeSession({
        restType: 'base',
        restTime: 30,
        sets: [makeSet(null, 0)],
      }),
    ])

    expect(result).toEqual({
      points: [
        {
          date: '2026-01-01',
          totalRepetitions: 0,
          averageWeight: 0,
          timeSpent: 0.5,
          efficiency: 0,
        },
      ],
      hasWeight: false,
      hasRepetitions: false,
    })
  })
})
