export interface MockWorkoutSet {
  id: string
  weight: number | null
  repetitions: number
  restTime: number | null
}

export interface MockWorkoutExercise {
  id: string
  name: string
  slug: string
  restType: 'base' | 'custom'
  restTime: number | null
  sets: MockWorkoutSet[]
}

export interface MockWorkout {
  id: string
  name: string | null
  date: string
  review: string | null
  nextNote: string | null
  exercises: MockWorkoutExercise[]
}

export const createMockWorkout = (id: string): MockWorkout => ({
  id,
  name: 'Push Day',
  date: '2026-09-12',
  review: 'Felt strong today. Keep the same tempo and add a little weight next time.',
  nextNote: 'Add 2.5 kg to the main press and keep the rest at 3 minutes.',
  exercises: [
    {
      id: 'exercise-1',
      name: 'Wide push-up',
      slug: 'wide-push-up',
      restType: 'base',
      restTime: 180,
      sets: [
        { id: 'set-1', weight: 10, repetitions: 12, restTime: null },
        { id: 'set-2', weight: 10, repetitions: 10, restTime: null },
        { id: 'set-3', weight: 5, repetitions: 10, restTime: null },
      ],
    },
    {
      id: 'exercise-2',
      name: 'Squat',
      slug: 'squat',
      restType: 'custom',
      restTime: null,
      sets: [
        { id: 'set-4', weight: 60, repetitions: 10, restTime: 150 },
        { id: 'set-5', weight: 70, repetitions: 8, restTime: 180 },
        { id: 'set-6', weight: 80, repetitions: 6, restTime: 180 },
      ],
    },
    {
      id: 'exercise-3',
      name: 'Kettlebell sumo deadlift',
      slug: 'kettlebell-sumo-deadlift',
      restType: 'base',
      restTime: 120,
      sets: [
        { id: 'set-7', weight: 24, repetitions: 12, restTime: null },
        { id: 'set-8', weight: 28, repetitions: 10, restTime: null },
      ],
    },
  ],
})
