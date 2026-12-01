import { useTranslations } from 'next-intl'
import { useState } from 'react'

import type { Workout } from '@/entities/workout/model/types'
import { ErrorMessage, PrimaryButton } from '@/shared/ui'

import useCreateWorkout from '../../model/useCreateWorkout'
import type { Controls, SlugTypes } from '../../model/useWorkoutControls'

const WorkoutCreateButton = ({
  workout,
  controls,
  getControls,
}: {
  workout: Workout
  controls: Controls[]
  getControls: (slug: SlugTypes) => Controls | null
}) => {
  const t = useTranslations('features.createWorkout')

  const [isButtonClicked, setIsButtonClicked] = useState(false)

  const { error, onClick, isSubmitting } = useCreateWorkout(workout, controls, getControls)

  const check = (() => {
    if (getControls('workoutName')?.isActive && !workout.name) {
      return t('enterNameOrRemoveFlag')
    } else if (getControls('workoutDate')?.isActive && !workout.date) {
      return t('enterDateOrRemoveFlag')
    } else if (getControls('nextWorkout')?.isActive && !workout.nextNote) {
      return t('enterNoteOrRemoveFlag')
    } else if (getControls('review')?.isActive && !workout.review) {
      return t('enterReviewOrRemoveFlag')
    } else if (workout.exercises.length === 0) {
      return t('atLeastOneExercise')
    }

    for (const exercise of workout.exercises) {
      if (exercise.sets.length === 0) {
        return t('atLeastOneSetPerExercise')
      }

      if (exercise.sets.some((set) => !set.isConfirmed)) {
        return t('confirmAllSets')
      }

      if (!exercise.isConfirmed) {
        return t('confirmAllExercises')
      }
    }

    return null
  })()

  return (
    <>
      {isButtonClicked ? (
        <ErrorMessage id="workout-create-error" errorMessage={check ?? (error || undefined)} />
      ) : null}
      <PrimaryButton
        text={isSubmitting ? t('creatingWorkout') : t('createWorkout')}
        width="100%"
        disabled={isButtonClicked && check ? true : false}
        onClick={() => {
          setIsButtonClicked(true)
          if (!check) {
            onClick()
          }
        }}
      />
    </>
  )
}

export default WorkoutCreateButton
