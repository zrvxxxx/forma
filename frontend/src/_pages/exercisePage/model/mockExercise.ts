import type { MuscleGroup, MuscleRole } from '@/entities/exercise/model/types'
import type { Locale } from '@/shared/config/i18n/config'

import type { ExercisePageCopy, MockExercise } from './types'

interface MockMuscleSource {
  slug: string
  group: MuscleGroup
  role: MuscleRole
  names: Record<Locale, string>
}

const SQUAT_MUSCLES: MockMuscleSource[] = [
  {
    slug: 'rectus-femoris',
    group: 'legs',
    role: 'agonist',
    names: { ru: 'Прямая мышца бедра', en: 'Rectus femoris' },
  },
  {
    slug: 'vastus-lateralis',
    group: 'legs',
    role: 'agonist',
    names: { ru: 'Латеральная широкая мышца бедра', en: 'Vastus lateralis' },
  },
  {
    slug: 'vastus-medialis',
    group: 'legs',
    role: 'agonist',
    names: { ru: 'Медиальная широкая мышца бедра', en: 'Vastus medialis' },
  },
  {
    slug: 'vastus-intermedius',
    group: 'legs',
    role: 'agonist',
    names: { ru: 'Промежуточная широкая мышца бедра', en: 'Vastus intermedius' },
  },
  {
    slug: 'gluteus-maximus',
    group: 'legs',
    role: 'agonist',
    names: { ru: 'Большая ягодичная мышца', en: 'Gluteus maximus' },
  },
  {
    slug: 'adductor-magnus',
    group: 'legs',
    role: 'synergist',
    names: { ru: 'Большая приводящая мышца', en: 'Adductor magnus' },
  },
  {
    slug: 'biceps-femoris',
    group: 'legs',
    role: 'synergist',
    names: { ru: 'Двуглавая мышца бедра', en: 'Biceps femoris' },
  },
  {
    slug: 'semitendinosus',
    group: 'legs',
    role: 'synergist',
    names: { ru: 'Полусухожильная мышца', en: 'Semitendinosus' },
  },
  {
    slug: 'semimembranosus',
    group: 'legs',
    role: 'synergist',
    names: { ru: 'Полуперепончатая мышца', en: 'Semimembranosus' },
  },
  {
    slug: 'soleus',
    group: 'legs',
    role: 'stabilizer',
    names: { ru: 'Камбаловидная мышца', en: 'Soleus' },
  },
  {
    slug: 'erector-spinae',
    group: 'back',
    role: 'stabilizer',
    names: { ru: 'Разгибатели спины', en: 'Erector spinae' },
  },
  {
    slug: 'rectus-abdominis',
    group: 'core',
    role: 'stabilizer',
    names: { ru: 'Прямая мышца живота', en: 'Rectus abdominis' },
  },
  {
    slug: 'transversus-abdominis',
    group: 'core',
    role: 'stabilizer',
    names: { ru: 'Поперечная мышца живота', en: 'Transversus abdominis' },
  },
]

const EXERCISE_PAGE_COPY: Record<Locale, ExercisePageCopy> = {
  ru: {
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
    about: {
      title: 'Об упражнении',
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
    about: {
      title: 'About this exercise',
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

const SQUAT_CONTENT: Record<Locale, Pick<MockExercise, 'name' | 'description' | 'fact'>> = {
  ru: {
    name: 'Приседания',
    description:
      'Приседания — базовое многосуставное упражнение, которое развивает силу ног и ягодиц. В работе одновременно участвуют тазобедренные, коленные и голеностопные суставы, а корпус удерживает равновесие.',
    fact: 'Приседания относят к самым энергозатратным силовым движениям: в них одновременно включаются крупные мышцы ног, ягодиц и корпуса.',
  },
  en: {
    name: 'Squat',
    description:
      'The squat is a compound lower-body exercise that builds strength in the legs and glutes. It engages the hips, knees, and ankles together while the core works to keep the torso stable.',
    fact: 'Squats are among the most energy-demanding strength movements because they recruit large muscle groups across the lower body and trunk at the same time.',
  },
}

const SQUAT_VIDEO: Pick<MockExercise, 'videoUrl' | 'videoPoster'> = {}

export const getMockExercise = (locale: Locale): MockExercise => ({
  slug: 'squat',
  ...SQUAT_CONTENT[locale],
  primaryGroup: 'legs',
  ...SQUAT_VIDEO,
  muscles: SQUAT_MUSCLES.map(({ slug, group, role, names }) => ({
    slug,
    group,
    role,
    name: names[locale],
  })),
})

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
