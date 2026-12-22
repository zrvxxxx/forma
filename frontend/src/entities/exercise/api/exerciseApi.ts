import api from '@/shared/api/api'
import type { Locale } from '@/shared/config/i18n/config'

type IncludeOption = 'groups' | 'muscles';

const exerciseApi = {
  async get(lang: Locale, include?: IncludeOption[]) {
    const params = new URLSearchParams({ lang });

    if (include?.length) {
      params.set('include', include.join(','));
    }

    return await api(`exercises?${params.toString()}`);
  },

  async getExercise(lang: Locale, slug: string) {
    const params = new URLSearchParams({ lang });

    return await api(`exercises/${slug}?${params.toString()}`);
  },

  async getMy(lang: Locale) {
    return await api(`users/me/exercises?lang=${lang}`)
  },

  async getHistory(exerciseSlug: string) {
    return await api(`workouts/exercises/${exerciseSlug}`)
  },
}

export default exerciseApi
