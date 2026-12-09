import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useRouter } from 'next/navigation'
import { useLocale, useTranslations } from 'next-intl'
import { useState } from 'react'

import type { Set } from '@/entities/set/model/types'
import type { Workout } from '@/entities/workout/model/types'
import type { Locale } from '@/shared/config/i18n/config'
import { ApiError } from '@/shared/lib/ApiError'
import useIdempotentKey from '@/shared/model/useIdempotentKey'

import createWorkout from '../api/createWorkout'

import type { Controls, SlugTypes } from './useWorkoutControls'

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

const useCreateWorkout = (workout: Workout, getControls: (slug: SlugTypes) => Controls | null) => {
  const router = useRouter()
  const t = useTranslations('common')
  const locale = useLocale() as Locale
  const queryClient = useQueryClient()

  const key = useIdempotentKey()

  const [isSubmitting, setIsSubmitting] = useState<boolean>(false)
  const [error, setError] = useState<false | string>(false)

  const body = {
    ...workout,
    name: getControls('workoutName')?.isActive ? workout.name : null,
    review: getControls('review')?.isActive ? workout.review : null,
    nextNote: getControls('nextWorkout')?.isActive ? workout.nextNote : null,
    exercises: getExercises(workout),
  }

  if (!getControls('workoutDate')?.isActive) {
    const d = new Date()

    body.date = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
  }

  const mutation = useMutation({
    mutationFn: async () => {
      const res = await createWorkout(body, key)
      if (!res.success) {
        throw new ApiError(res.message, res.code, res.status)
      }
    },
    onSuccess: () => {
      router.push('/')
      setIsSubmitting(false)
      queryClient.invalidateQueries({ queryKey: ['exercises', 'me', locale] })
      queryClient.invalidateQueries({ queryKey: ['workouts', 'me', locale] })
      workout.exercises.forEach((e) =>
        queryClient.invalidateQueries({ queryKey: ['exercise', 'me', e.slug] }),
      )
    },
    onError: (err: ApiError) => {
      const message = (() => {
        if (err.code && t.has(err.code)) {
          return t(err.code)
        }
        return t('SERVER_ERROR')
      })()
      setError(message)
      setIsSubmitting(false)
    },
  })

  const onClick = async () => {
    setIsSubmitting(true)

    await mutation.mutateAsync()

    setIsSubmitting(false)
  }

  return {
    onClick,
    error,
    isSubmitting,
  }
}

export default useCreateWorkout
