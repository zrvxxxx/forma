import { useRouter } from 'next/navigation'

import type { Set } from '@/entities/set/model/types'
import type { Workout } from '@/entities/workout/model/types'

import createWorkout from '../api/createWorkout'

const getSets = (sets: Set[]) => {
  return sets.map((set) => {
    if (set.restTime) {
      return {
        weight: set.weight,
        repetitions: set.repetitions,
        restTime: set.restTime,
      }
    }

    return {
      weight: set.weight,
      repetitions: set.repetitions,
    }
  })
}

const getExercises = (workout: Workout) => {
  return workout.exercises.map((exercise) => {
      if (exercise.restTime) {
        return {
          slug: exercise.slug,
          timeMode: exercise.timeMode,
          restTime: exercise.restTime,
          sets: getSets(exercise.sets),
        }
      }

      return {
        slug: exercise.slug,
        timeMode: exercise.timeMode,
        sets: getSets(exercise.sets),
      }
    })
}

const useCreateWorkout = (
  workout: Workout,
  controls: { onClick: () => void; label: string; isActive: boolean }[],
) => {
  const router = useRouter()

  const body = {
    ...workout,
    exercises: getExercises(workout),
  }

  if (!controls[0].isActive) {
    const d = new Date()

    body.date = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
  }

  const onClick = async () => {
    const { success } = await createWorkout(body)

    if (success) {
      router.push('/')
    }
  }

  return {
    onClick,
  }
}

export default useCreateWorkout
