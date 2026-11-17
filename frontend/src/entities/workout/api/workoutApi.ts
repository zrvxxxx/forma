import api from '@/shared/api/api'

const workoutApi = {
  async get(cursor: string | null, limit = 20) {
    const params = new URLSearchParams({ limit: String(limit) })
    if (cursor) {
      params.set('cursor', cursor)
    }

    return await api(`workouts?${params}`)
  },
}

export default workoutApi
