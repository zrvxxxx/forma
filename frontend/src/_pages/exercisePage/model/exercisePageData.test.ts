import { describe, expect, it } from 'vitest'

import type { ExerciseInfo } from '@/entities/exercise/model/types'

import { formatMuscleCount, getExerciseDetails, getExercisePageCopy } from './exercisePageData'

const exercise: ExerciseInfo = {
  slug: 'calf-raise',
  name: 'Calf raise',
  media: 'exercises/calf-raise/video-v1.mp4',
  videoUrl: 'https://media.example.com/exercises/calf-raise/video-v1.mp4',
  muscles: [
    {
      muscle: 'gastrocnemius',
      name: 'Икроножная мышца',
      group: 'legs',
      role: 'agonist',
    },
    {
      muscle: 'soleus',
      name: 'Камбаловидная мышца',
      group: 'legs',
      role: 'synergist',
    },
  ],
}

describe('exercisePageData', () => {
  it('maps exercise info from the API', () => {
    expect(getExerciseDetails(exercise)).toEqual({
      slug: 'calf-raise',
      name: 'Calf raise',
      videoUrl: 'https://media.example.com/exercises/calf-raise/video-v1.mp4',
      muscles: [
        {
          slug: 'gastrocnemius',
          name: 'Икроножная мышца',
          group: 'legs',
          role: 'agonist',
        },
        {
          slug: 'soleus',
          name: 'Камбаловидная мышца',
          group: 'legs',
          role: 'synergist',
        },
      ],
    })
  })

  it('returns null when the API returns no exercise', () => {
    expect(getExerciseDetails(null)).toBeNull()
  })

  it('provides localized copy', () => {
    expect(getExercisePageCopy('ru').groups.back).toBe('Спина')
    expect(getExercisePageCopy('ru').roles.agonist).toBe('Основные')
    expect(getExercisePageCopy('en').groups.back).toBe('Back')
    expect(getExercisePageCopy('en').roles.agonist).toBe('Agonists')
    expect(getExercisePageCopy('en').media.title).toBe('Exercise video')
  })

  it('formats muscle counts for each locale', () => {
    expect(formatMuscleCount(1, 'ru')).toBe('1 мышца')
    expect(formatMuscleCount(2, 'ru')).toBe('2 мышцы')
    expect(formatMuscleCount(5, 'ru')).toBe('5 мышц')
    expect(formatMuscleCount(1, 'en')).toBe('1 muscle')
    expect(formatMuscleCount(2, 'en')).toBe('2 muscles')
  })
})
