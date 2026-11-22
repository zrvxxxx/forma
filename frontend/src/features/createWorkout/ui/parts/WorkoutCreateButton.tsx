import { useTranslations } from 'next-intl'
import { useState } from 'react'

import type { Workout } from '@/entities/workout/model/types'
import { ErrorMessage, PrimaryButton } from '@/shared/ui'

import useCreateWorkout from '../../model/useCreateWorkout'

const WorkoutCreateButton = ({
  workout,
  controls,
}: {
  workout: Workout
  controls: { onClick: () => void; label: string; isActive: boolean }[]
}) => {
  const t = useTranslations('features.createWorkout')

  const [isButtonClicked, setIsButtonClicked] = useState(false)

  const { error, onClick, isSubmitting } = useCreateWorkout(workout, controls)

  const check = (() => {
    if (controls[0].isActive && !workout.date) {
      return t('enterDateOrRemoveFlag')
    } else if (controls[1].isActive && !workout.nextNote) {
      return t('enterNoteOrRemoveFlag')
    } else if (controls[2].isActive && !workout.review) {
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
