import api from '@/shared/api/api'

const workoutApi = {
  async get(limit = 20, offset = 0) {
    return await api(`workouts?limit=${limit}&offset=${offset}`)
  },
}

export default workoutApi
