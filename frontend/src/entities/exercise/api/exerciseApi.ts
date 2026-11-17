import api from '@/shared/api/api'

const exerciseApi = {
  async get() {
    return await api(`exercises`)
  },
}

export default exerciseApi
