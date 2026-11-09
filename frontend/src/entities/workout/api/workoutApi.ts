import api from "@/shared/api/api"

const workoutApi = {
  async get({ limit = 20, offset = 0 }) {
    api(`workouts?limit=${limit}&offset=${offset}`)
    return [{ date: '2008' }]
  },
}

export default workoutApi
