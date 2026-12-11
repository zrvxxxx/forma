import api from '@/shared/api/api'

const deleteWorkout = (id: string) => {
  return api(`workouts/${id}`, {
    method: 'DELETE',
  })
}

export default deleteWorkout
