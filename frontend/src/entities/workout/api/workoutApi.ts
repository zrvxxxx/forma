import api from '@/shared/api/api'
import type { Locale } from '@/shared/config/i18n/config'

const workoutApi = {
  async get(workoutId: string, lang: Locale) {
    return await api(`workouts/${workoutId}?lang=${lang}`)
  },

  async getAll(cursor: string | null, lang: Locale, limit = 20) {
    const params = new URLSearchParams({ limit: String(limit), lang: String(lang) })
    if (cursor) {
      params.set('cursor', cursor)
    }

    return await api(`workouts?${params}`)
  },

  async getMyDates() {
    return await api('workouts/dates')
  },
}

export default workoutApi
