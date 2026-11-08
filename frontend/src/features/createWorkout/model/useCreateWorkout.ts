import { useRouter } from 'next/navigation'

import type { Workout } from '@/entities/workout/model/types'
import api from '@/shared/api/api'

const useCreateWorkout = (
  workout: Workout,
  controls: { onClick: () => void; label: string; isActive: boolean }[],
) => {
  const router = useRouter()

  const body = { ...workout }

  if (!controls[0].isActive) {
    const d = new Date()

    body.date = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
  }

  const onClick = async () => {
    const { success } = await api('workouts', {
      method: 'POST',
      body: JSON.stringify(body),
    })

    if (success) {
      router.push('/')
    }
  }

  const check = () => {
    const sets = workout.exercises.some(exercise => {
      return exercise.sets.some(set => !set.isConfirmed)
    })

    const setsLength = workout.exercises.some(exercise => {
      return exercise.sets.length === 0
    })

    if (controls[0].isActive && !workout.date) {
      return 'введите свою дату или уберите флаг'
    } else if (controls[1].isActive && !workout.nextNote) {
      return 'введите заметку для следующей тренировки или уберите флаг'
    } else if (controls[2].isActive && !workout.review) {
      return 'введите ревью или уберите флаг'
    } else if (workout.exercises.length === 0) {
      return 'должно быть хотя бы одно упражнение'
    } else if (setsLength) {
      return 'в каждом упранении должен быть хотя бы один подход'
    } else if (sets) {
      return 'подтвердите все существующие подходы'
    } else if (workout.exercises.some(exercise => !exercise.isConfirmed)) {
      return 'подтвердите все существующие упражнения'
    }  
  }

  return {
    onClick,
    check: check(),
  }
}

export default useCreateWorkout
