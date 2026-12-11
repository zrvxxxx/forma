import api from '@/shared/api/api'
import type { Locale } from '@/shared/config/i18n/config'

const exerciseApi = {
  async get(lang: Locale) {
    return await api(`exercises?lang=${lang}`)
  },

  async getMy(lang: Locale) {
    return await api(`users/me/exercises?lang=${lang}`)
  },

  async getHistory(exerciseSlug: string) {
    return await api(`workouts/exercises?slug=${exerciseSlug}`)
  },
}

export default exerciseApi
