import { useMutation } from '@tanstack/react-query'
import { useRouter } from 'next/navigation'
import { useTranslations } from 'next-intl'
import { useState } from 'react'

import type { Set } from '@/entities/set/model/types'
import type { Workout } from '@/entities/workout/model/types'
import { ApiError } from '@/shared/lib/ApiError'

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
  const t = useTranslations('common')

  const [error, setError] = useState<false | string>(false)

  const body = {
    ...workout,
    exercises: getExercises(workout),
  }

  if (!controls[0].isActive) {
    const d = new Date()

    body.date = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
  }

  const mutation = useMutation({
    mutationFn: async () => {
      const res = await createWorkout(body)
      if (!res.success) {
        throw new ApiError(res.message, res.code, res.status)
      }
      
    },
    onSuccess: () => {
      router.push('/')
    }, 
    onError: (err: ApiError) => {
      setError(t(`${t(err.code) ?? t('SERVER_ERROR')}`))
    }
  })

  const onClick = async () => {
    mutation.mutateAsync()
  }

  return {
    onClick,
    error
  }
}

export default useCreateWorkout
