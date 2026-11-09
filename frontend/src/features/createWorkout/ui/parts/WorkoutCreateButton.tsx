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
  const [isButtonClicked, setIsButtonClicked] = useState(false)

  const { onClick } = useCreateWorkout(workout, controls)

  const check = () => {
    if (controls[0].isActive && !workout.date) {
      return 'введите свою дату или уберите флаг'
    } else if (controls[1].isActive && !workout.nextNote) {
      return 'введите заметку для следующей тренировки или уберите флаг'
    } else if (controls[2].isActive && !workout.review) {
      return 'введите ревью или уберите флаг'
    } else if (workout.exercises.length === 0) {
      return 'должно быть хотя бы одно упражнение'
    }

    for (const exercise of workout.exercises) {
      if (exercise.sets.length === 0) {
        return 'в каждом упранении должен быть хотя бы один подход'
      }

      if (exercise.sets.some((set) => !set.isConfirmed)) {
        return 'подтвердите все существующие подходы'
      }

      if (!exercise.isConfirmed) {
        return 'подтвердите все существующие упражнения'
      }
    }

    return null
  }

  return (
    <>
      {isButtonClicked ? (
        <ErrorMessage id="workout-create-error" errorMessage={check() ?? undefined} />
      ) : null}
      <PrimaryButton
        text="Create workout"
        width="100%"
        onClick={() => {
          setIsButtonClicked(true)
          onClick()
        }}
      />
    </>
  )
}

export default WorkoutCreateButton
