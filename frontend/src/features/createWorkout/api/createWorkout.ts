import api from '@/shared/api/api'

const createWorkout = async (data: any, key: string) => {
  return await api('workouts', {
    method: 'POST',
    headers: {
      'idempotency-key': key,
    },
    body: JSON.stringify(data),
  })
}

export default createWorkout
