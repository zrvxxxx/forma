import api from '@/shared/api/api'

const createWorkout = async (data: any) => {
  return await api('workouts', {
    method: 'POST',
    body: JSON.stringify(data),
  })
}

export default createWorkout
