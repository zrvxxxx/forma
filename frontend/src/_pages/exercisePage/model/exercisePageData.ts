import type { ExerciseInfo } from '@/entities/exercise/model/types'
import type { Locale } from '@/shared/config/i18n/config'

import type { ExerciseDetails, ExercisePageCopy } from './types'

const EXERCISE_PAGE_COPY: Record<Locale, ExercisePageCopy> = {
  ru: {
    pageTitle: 'Упражнение',
    loadingLabel: 'Загрузка упражнения',
    notFound: 'Упражнение не найдено',
    overview: {
      eyebrow: 'Основная группа',
      caption: 'Основная нагрузка упражнения приходится на эту группу мышц.',
    },
    media: {
      title: 'Видео упражнения',
      playerLabel: 'Видеоплеер',
      placeholderTitle: 'Видео техники',
      placeholderText: 'Здесь появится демонстрация выполнения упражнения.',
      unsupportedText: 'Ваш браузер не поддерживает воспроизведение видео.',
    },
    metrics: {
      totalMuscles: 'Мышц всего',
      primaryMuscles: 'Основных',
      groups: 'Групп',
    },
    groupDistribution: {
      title: 'Распределение по группам',
      caption: 'Вклад групп мышц с учётом их роли в упражнении.',
    },
    roleDistribution: {
      title: 'Роли мышц',
      caption: 'Состав упражнения по роли мышц.',
      chartLabel: 'Распределение мышц по ролям',
      totalLabel: 'всего',
    },
    muscles: {
      title: 'Полный список мышц',
      caption: 'Мышцы, которые участвуют в упражнении, сгруппированы по роли.',
    },
    roles: {
      agonist: 'Основные',
      synergist: 'Синергисты',
      stabilizer: 'Стабилизаторы',
      antagonist: 'Антагонисты',
    },
    groups: {
      chest: 'Грудь',
      back: 'Спина',
      shoulders: 'Плечи',
      arms: 'Руки',
      core: 'Кор',
      legs: 'Ноги',
    },
    muscleCountForms: {
      one: 'мышца',
      few: 'мышцы',
      many: 'мышц',
      other: 'мышц',
    },
  },
  en: {
    pageTitle: 'Exercise',
    loadingLabel: 'Loading exercise',
    notFound: 'Exercise not found',
    overview: {
      eyebrow: 'Primary group',
      caption: 'The main load of the exercise falls on this muscle group.',
    },
    media: {
      title: 'Exercise video',
      playerLabel: 'Video player',
      placeholderTitle: 'Technique video',
      placeholderText: 'A demonstration of the exercise will appear here.',
      unsupportedText: 'Your browser does not support video playback.',
    },
    metrics: {
      totalMuscles: 'Total muscles',
      primaryMuscles: 'Primary',
      groups: 'Groups',
    },
    groupDistribution: {
      title: 'Distribution by group',
      caption: 'Contribution of muscle groups based on their role in the exercise.',
    },
    roleDistribution: {
      title: 'Muscle roles',
      caption: 'Exercise composition by muscle role.',
      chartLabel: 'Distribution of muscles by role',
      totalLabel: 'total',
    },
    muscles: {
      title: 'All muscles',
      caption: 'Muscles involved in the exercise, grouped by role.',
    },
    roles: {
      agonist: 'Agonists',
      synergist: 'Synergists',
      stabilizer: 'Stabilizers',
      antagonist: 'Antagonists',
    },
    groups: {
      chest: 'Chest',
      back: 'Back',
      shoulders: 'Shoulders',
      arms: 'Arms',
      core: 'Core',
      legs: 'Legs',
    },
    muscleCountForms: {
      one: 'muscle',
      other: 'muscles',
    },
  },
}

const formatMuscleName = (muscle: string) =>
  muscle
    .split('-')
    .map((part, index) => (index === 0 ? part.charAt(0).toUpperCase() + part.slice(1) : part))
    .join(' ')

export const getExerciseDetails = (exercise: ExerciseInfo | null): ExerciseDetails | null => {
  if (!exercise) {
    return null
  }

  return {
    slug: exercise.slug,
    name: exercise.name,
    videoUrl: exercise.videoUrl,
    muscles: exercise.muscles.map(({ muscle, group, role }) => ({
      slug: muscle,
      name: formatMuscleName(muscle),
      group,
      role,
    })),
  }
}

export const getExercisePageCopy = (locale: Locale) => EXERCISE_PAGE_COPY[locale]

export const formatMuscleCount = (count: number, locale: Locale) => {
  const forms = getExercisePageCopy(locale).muscleCountForms
  const category = new Intl.PluralRules(locale).select(count)
  const formsByCategory: Record<string, string | undefined> = {
    one: forms.one,
    few: forms.few,
    many: forms.many,
    other: forms.other,
  }

  return `${count} ${formsByCategory[category] ?? forms.other}`
}
