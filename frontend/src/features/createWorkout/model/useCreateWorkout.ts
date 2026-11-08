import { useRouter } from 'next/navigation'

import type { Workout } from '@/entities/workout/model/types'
import api from '@/shared/api/api'

const useCreateWorkout = (
  workout: Workout,
  controls: { onClick: () => void; label: string; isActive: boolean }[],
) => {
  const router = useRouter()

  const onClick = async () => {
    const body = { ...workout }

    if (!controls[0].isActive) {
      const d = new Date()

      body.date = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
    }

    const { success } = await api('workouts', {
      method: 'POST',
      body: JSON.stringify(body),
    })
    if (success) {
      router.push('/')
    }
  }

  return {
    onClick,
  }
}

export default useCreateWorkout
