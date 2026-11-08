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
    if (controls[0].isActive && !workout.date) {
      return 'введите свою дату или уберите флаг'
    } else if (controls[1].isActive && !workout.nextNote) {
      return 'введите заметку для следующей тренировки или уберите флаг'
    } else if (controls[2].isActive && !workout.review) {
      return 'введите ревью или уберите флаг'
    }
  }

  return {
    onClick,
    check: check(),
  }
}

export default useCreateWorkout
