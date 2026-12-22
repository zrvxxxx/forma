import { describe, expect, it } from 'vitest'

import { formatMuscleCount, getExercisePageCopy, getMockExercise } from './mockExercise'

describe('mockExercise', () => {
  it('returns localized squat details with the full seeded muscle list', () => {
    const ruExercise = getMockExercise('ru')
    const enExercise = getMockExercise('en')

    expect(ruExercise.name).toBe('Приседания')
    expect(ruExercise.primaryGroup).toBe('legs')
    expect(ruExercise.description).toContain('многосуставное упражнение')
    expect(ruExercise.fact).toContain('энергозатратным')
    expect(ruExercise.muscles).toHaveLength(13)
    expect(ruExercise.muscles[0]).toMatchObject({
      slug: 'rectus-femoris',
      name: 'Прямая мышца бедра',
      group: 'legs',
      role: 'agonist',
    })
    expect(enExercise.name).toBe('Squat')
    expect(enExercise.description).toContain('compound lower-body exercise')
    expect(enExercise.fact).toContain('energy-demanding')
    expect(enExercise.muscles[0].name).toBe('Rectus femoris')
    expect(enExercise.muscles.at(-1)).toMatchObject({
      slug: 'transversus-abdominis',
      group: 'core',
      role: 'stabilizer',
    })
  })

  it('provides localized copy', () => {
    expect(getExercisePageCopy('ru').groups.back).toBe('Спина')
    expect(getExercisePageCopy('ru').roles.agonist).toBe('Основные')
    expect(getExercisePageCopy('ru').about.title).toBe('Об упражнении')
    expect(getExercisePageCopy('en').groups.back).toBe('Back')
    expect(getExercisePageCopy('en').roles.agonist).toBe('Agonists')
    expect(getExercisePageCopy('en').media.placeholderTitle).toBe('Technique video')
  })

  it('formats muscle counts for each locale', () => {
    expect(formatMuscleCount(1, 'ru')).toBe('1 мышца')
    expect(formatMuscleCount(2, 'ru')).toBe('2 мышцы')
    expect(formatMuscleCount(5, 'ru')).toBe('5 мышц')
    expect(formatMuscleCount(1, 'en')).toBe('1 muscle')
    expect(formatMuscleCount(2, 'en')).toBe('2 muscles')
  })
})
