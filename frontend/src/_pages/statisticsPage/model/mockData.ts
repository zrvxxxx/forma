import type { Activity } from 'react-activity-calendar'

export type ExerciseSlug =
  | 'wide-pull-up'
  | 'medium-pull-up'
  | 'wide-push-up'
  | 'medium-push-up'
  | 'military-push-up'
  | 'diamond-push-up'
  | 'squat'
  | 'forward-lean-dip'
  | 'upright-dip'
  | 'goblet-squat'
  | 'kettlebell-romanian-deadlift'
  | 'dead-hang'
  | 'hand-gripper'
  | 'kettlebell-swing'
  | 'crunch'
  | 'plank'
  | 'jump-rope'

export type RestType = 'base' | 'custom'

export interface ExerciseTypeOption {
  slug: ExerciseSlug
  nameRu: string
  nameEn: string
}

export interface MockSetRow {
  id: string
  weight: number | null
  repetitions: number | null
  restTime: number | null
  position: number
}

export interface MockExerciseRow {
  id: string
  slug: ExerciseSlug
  restType: RestType
  restTime: number | null
  position: number
  sets: MockSetRow[]
}

export interface MockWorkoutRow {
  id: string
  name: string | null
  performedOn: string
  review: string | null
  nextNote: string | null
  exercises: MockExerciseRow[]
}

export interface ExerciseChartPoint {
  performedOn: string
  setsCount: number
  totalWeight: number
  averageQuality: number
}

export const MOCK_EXERCISE_TYPES: ExerciseTypeOption[] = [
  { slug: 'wide-pull-up', nameRu: 'Широкие подтягивания', nameEn: 'Wide pull-up' },
  { slug: 'medium-pull-up', nameRu: 'Средние подтягивания', nameEn: 'Medium pull-up' },
  { slug: 'wide-push-up', nameRu: 'Широкие отжимания', nameEn: 'Wide push-up' },
  { slug: 'medium-push-up', nameRu: 'Средние отжимания', nameEn: 'Medium push-up' },
  { slug: 'military-push-up', nameRu: 'Армейские отжимания', nameEn: 'Military push-up' },
  { slug: 'diamond-push-up', nameRu: 'Алмазные отжимания', nameEn: 'Diamond push-up' },
  { slug: 'squat', nameRu: 'Приседания', nameEn: 'Squat' },
  { slug: 'forward-lean-dip', nameRu: 'Брусья с наклоном вперёд', nameEn: 'Forward-lean dip' },
  { slug: 'upright-dip', nameRu: 'Брусья без наклона', nameEn: 'Upright dip' },
  { slug: 'goblet-squat', nameRu: 'Гоблет-приседания', nameEn: 'Goblet squat' },
  {
    slug: 'kettlebell-romanian-deadlift',
    nameRu: 'Румынская тяга гирей',
    nameEn: 'Kettlebell Romanian deadlift',
  },
  { slug: 'dead-hang', nameRu: 'Вис на турнике', nameEn: 'Dead hang' },
  { slug: 'hand-gripper', nameRu: 'Сжимание эспандера', nameEn: 'Hand gripper squeeze' },
  { slug: 'kettlebell-swing', nameRu: 'Махи гирей', nameEn: 'Kettlebell swing' },
  { slug: 'crunch', nameRu: 'Скручивания', nameEn: 'Crunch' },
  { slug: 'plank', nameRu: 'Планка', nameEn: 'Plank' },
  { slug: 'jump-rope', nameRu: 'Прыжки на скакалке', nameEn: 'Jump rope' },
]

export const MOCK_ACTIVITY: Activity[] = [
  { date: '2025-12-01', count: 0, level: 0 },
  { date: '2025-12-03', count: 1, level: 1 },
  { date: '2025-12-08', count: 2, level: 2 },
  { date: '2025-12-15', count: 1, level: 1 },
  { date: '2025-12-22', count: 3, level: 3 },
  { date: '2025-12-29', count: 2, level: 2 },
  { date: '2026-01-05', count: 4, level: 4 },
  { date: '2026-01-09', count: 1, level: 1 },
  { date: '2026-01-14', count: 2, level: 2 },
  { date: '2026-01-21', count: 3, level: 3 },
  { date: '2026-01-28', count: 1, level: 1 },
  { date: '2026-02-04', count: 2, level: 2 },
  { date: '2026-02-07', count: 4, level: 4 },
  { date: '2026-02-11', count: 2, level: 2 },
  { date: '2026-02-18', count: 1, level: 1 },
  { date: '2026-02-25', count: 3, level: 3 },
  { date: '2026-03-04', count: 3, level: 3 },
  { date: '2026-03-07', count: 4, level: 4 },
  { date: '2026-03-12', count: 2, level: 2 },
  { date: '2026-03-19', count: 1, level: 1 },
  { date: '2026-03-26', count: 3, level: 3 },
  { date: '2026-04-02', count: 2, level: 2 },
  { date: '2026-04-04', count: 4, level: 4 },
  { date: '2026-04-09', count: 1, level: 1 },
  { date: '2026-04-16', count: 2, level: 2 },
  { date: '2026-04-23', count: 3, level: 3 },
  { date: '2026-04-30', count: 1, level: 1 },
  { date: '2026-05-02', count: 4, level: 4 },
  { date: '2026-05-07', count: 2, level: 2 },
  { date: '2026-05-14', count: 3, level: 3 },
  { date: '2026-05-21', count: 1, level: 1 },
  { date: '2026-05-28', count: 2, level: 2 },
  { date: '2026-06-04', count: 1, level: 1 },
  { date: '2026-06-06', count: 4, level: 4 },
  { date: '2026-06-11', count: 2, level: 2 },
  { date: '2026-06-18', count: 3, level: 3 },
  { date: '2026-06-25', count: 1, level: 1 },
  { date: '2026-07-02', count: 2, level: 2 },
  { date: '2026-07-04', count: 4, level: 4 },
  { date: '2026-07-09', count: 1, level: 1 },
  { date: '2026-07-16', count: 3, level: 3 },
  { date: '2026-07-23', count: 2, level: 2 },
  { date: '2026-07-30', count: 1, level: 1 },
  { date: '2026-08-06', count: 2, level: 2 },
  { date: '2026-08-08', count: 4, level: 4 },
  { date: '2026-08-13', count: 1, level: 1 },
  { date: '2026-08-20', count: 3, level: 3 },
  { date: '2026-08-27', count: 2, level: 2 },
  { date: '2026-09-03', count: 1, level: 1 },
  { date: '2026-09-05', count: 4, level: 4 },
  { date: '2026-09-10', count: 2, level: 2 },
  { date: '2026-09-17', count: 3, level: 3 },
  { date: '2026-09-24', count: 1, level: 1 },
  { date: '2026-10-01', count: 2, level: 2 },
  { date: '2026-10-08', count: 1, level: 1 },
  { date: '2026-10-10', count: 4, level: 4 },
  { date: '2026-10-15', count: 3, level: 3 },
  { date: '2026-10-22', count: 2, level: 2 },
  { date: '2026-10-29', count: 1, level: 1 },
  { date: '2026-11-05', count: 2, level: 2 },
  { date: '2026-11-07', count: 4, level: 4 },
  { date: '2026-11-12', count: 3, level: 3 },
  { date: '2026-11-19', count: 1, level: 1 },
  { date: '2026-11-26', count: 2, level: 2 },
  { date: '2026-12-03', count: 3, level: 3 },
  { date: '2026-12-05', count: 4, level: 4 },
  { date: '2026-12-06', count: 0, level: 0 },
]

export const MOCK_ACTIVITY_LEVELS: Activity[] = MOCK_ACTIVITY.map((activity) => ({
  ...activity,
  level: activity.count > 0 ? 1 : 0,
}))

const makeSets = (
  prefix: string,
  restType: RestType,
  entries: ReadonlyArray<readonly [number | null, number | null]>,
): MockSetRow[] =>
  entries.map(([weight, repetitions], index) => ({
    id: `${prefix}-set-${index + 1}`,
    weight,
    repetitions,
    restTime: restType === 'custom' ? 90 : null,
    position: index + 1,
  }))

export const MOCK_WORKOUTS: MockWorkoutRow[] = [
  {
    id: 'workout-2026-01-10',
    name: 'Силовой старт',
    performedOn: '2026-01-10',
    review: 'Хорошая база для начала цикла.',
    nextNote: 'Добавить вес в махах.',
    exercises: [
      {
        id: 'exercise-2026-01-10-1',
        slug: 'military-push-up',
        restType: 'base',
        restTime: 90,
        position: 1,
        sets: makeSets('exercise-2026-01-10-1', 'base', [
          [null, 12],
          [null, 10],
          [5, 8],
        ]),
      },
      {
        id: 'exercise-2026-01-10-2',
        slug: 'plank',
        restType: 'custom',
        restTime: null,
        position: 2,
        sets: makeSets('exercise-2026-01-10-2', 'custom', [
          [null, 1],
          [null, 1],
        ]),
      },
      {
        id: 'exercise-2026-01-10-3',
        slug: 'kettlebell-swing',
        restType: 'base',
        restTime: 120,
        position: 3,
        sets: makeSets('exercise-2026-01-10-3', 'base', [
          [16, 15],
          [16, 15],
          [20, 12],
        ]),
      },
    ],
  },
  {
    id: 'workout-2026-02-07',
    name: 'Объёмная тренировка',
    performedOn: '2026-02-07',
    review: 'Выносливость заметно выросла.',
    nextNote: 'Следить за техникой в скручиваниях.',
    exercises: [
      {
        id: 'exercise-2026-02-07-1',
        slug: 'wide-push-up',
        restType: 'base',
        restTime: 90,
        position: 1,
        sets: makeSets('exercise-2026-02-07-1', 'base', [
          [null, 15],
          [null, 12],
          [5, 10],
        ]),
      },
      {
        id: 'exercise-2026-02-07-2',
        slug: 'crunch',
        restType: 'custom',
        restTime: null,
        position: 2,
        sets: makeSets('exercise-2026-02-07-2', 'custom', [
          [null, 20],
          [5, 18],
          [5, 15],
        ]),
      },
      {
        id: 'exercise-2026-02-07-3',
        slug: 'jump-rope',
        restType: 'base',
        restTime: 60,
        position: 3,
        sets: makeSets('exercise-2026-02-07-3', 'base', [
          [null, 100],
          [null, 120],
        ]),
      },
    ],
  },
  {
    id: 'workout-2026-03-07',
    name: 'Тяга и ноги',
    performedOn: '2026-03-07',
    review: 'Подтягивания с дополнительным весом идут уверенно.',
    nextNote: 'Попробовать 12,5 кг в последнем подходе.',
    exercises: [
      {
        id: 'exercise-2026-03-07-1',
        slug: 'wide-pull-up',
        restType: 'custom',
        restTime: null,
        position: 1,
        sets: makeSets('exercise-2026-03-07-1', 'custom', [
          [5, 8],
          [5, 7],
          [10, 5],
          [10, 5],
        ]),
      },
      {
        id: 'exercise-2026-03-07-2',
        slug: 'medium-push-up',
        restType: 'base',
        restTime: 90,
        position: 2,
        sets: makeSets('exercise-2026-03-07-2', 'base', [
          [null, 20],
          [5, 15],
          [5, 12],
        ]),
      },
      {
        id: 'exercise-2026-03-07-3',
        slug: 'squat',
        restType: 'base',
        restTime: 150,
        position: 3,
        sets: makeSets('exercise-2026-03-07-3', 'base', [
          [50, 8],
          [55, 6],
          [60, 5],
          [60, 5],
        ]),
      },
    ],
  },
  {
    id: 'workout-2026-04-04',
    name: 'Верх тела',
    performedOn: '2026-04-04',
    review: 'Комфортный рабочий вес.',
    nextNote: 'Держать отдых не больше 90 секунд.',
    exercises: [
      {
        id: 'exercise-2026-04-04-1',
        slug: 'medium-pull-up',
        restType: 'custom',
        restTime: null,
        position: 1,
        sets: makeSets('exercise-2026-04-04-1', 'custom', [
          [5, 8],
          [7.5, 6],
          [10, 5],
          [10, 4],
        ]),
      },
      {
        id: 'exercise-2026-04-04-2',
        slug: 'wide-push-up',
        restType: 'base',
        restTime: 90,
        position: 2,
        sets: makeSets('exercise-2026-04-04-2', 'base', [
          [null, 18],
          [5, 12],
          [7.5, 10],
        ]),
      },
      {
        id: 'exercise-2026-04-04-3',
        slug: 'goblet-squat',
        restType: 'base',
        restTime: 120,
        position: 3,
        sets: makeSets('exercise-2026-04-04-3', 'base', [
          [20, 10],
          [22, 8],
          [24, 6],
        ]),
      },
    ],
  },
  {
    id: 'workout-2026-05-02',
    name: 'Прогрессия',
    performedOn: '2026-05-02',
    review: 'Прибавка в подтягиваниях.',
    nextNote: 'Следующий шаг — 15 кг.',
    exercises: [
      {
        id: 'exercise-2026-05-02-1',
        slug: 'wide-pull-up',
        restType: 'custom',
        restTime: null,
        position: 1,
        sets: makeSets('exercise-2026-05-02-1', 'custom', [
          [7.5, 8],
          [10, 6],
          [12.5, 5],
          [12.5, 4],
        ]),
      },
      {
        id: 'exercise-2026-05-02-2',
        slug: 'diamond-push-up',
        restType: 'base',
        restTime: 90,
        position: 2,
        sets: makeSets('exercise-2026-05-02-2', 'base', [
          [null, 15],
          [5, 12],
          [7.5, 8],
        ]),
      },
      {
        id: 'exercise-2026-05-02-3',
        slug: 'forward-lean-dip',
        restType: 'base',
        restTime: 120,
        position: 3,
        sets: makeSets('exercise-2026-05-02-3', 'base', [
          [null, 10],
          [5, 8],
          [5, 6],
        ]),
      },
    ],
  },
  {
    id: 'workout-2026-06-06',
    name: 'Тяга гири',
    performedOn: '2026-06-06',
    review: 'Спина хорошо отзывается на тягу.',
    nextNote: 'Не увеличивать вес резко.',
    exercises: [
      {
        id: 'exercise-2026-06-06-1',
        slug: 'medium-pull-up',
        restType: 'custom',
        restTime: null,
        position: 1,
        sets: makeSets('exercise-2026-06-06-1', 'custom', [
          [7.5, 8],
          [10, 7],
          [12.5, 5],
          [12.5, 4],
        ]),
      },
      {
        id: 'exercise-2026-06-06-2',
        slug: 'military-push-up',
        restType: 'base',
        restTime: 90,
        position: 2,
        sets: makeSets('exercise-2026-06-06-2', 'base', [
          [null, 15],
          [5, 12],
          [7.5, 10],
        ]),
      },
      {
        id: 'exercise-2026-06-06-3',
        slug: 'kettlebell-romanian-deadlift',
        restType: 'base',
        restTime: 150,
        position: 3,
        sets: makeSets('exercise-2026-06-06-3', 'base', [
          [24, 12],
          [24, 10],
          [28, 8],
        ]),
      },
    ],
  },
  {
    id: 'workout-2026-07-04',
    name: 'Силовая база',
    performedOn: '2026-07-04',
    review: 'Стабильно держу технику на приседаниях.',
    nextNote: 'Добавить подход в брусьях.',
    exercises: [
      {
        id: 'exercise-2026-07-04-1',
        slug: 'wide-pull-up',
        restType: 'custom',
        restTime: null,
        position: 1,
        sets: makeSets('exercise-2026-07-04-1', 'custom', [
          [10, 7],
          [12.5, 6],
          [15, 5],
          [15, 4],
        ]),
      },
      {
        id: 'exercise-2026-07-04-2',
        slug: 'upright-dip',
        restType: 'base',
        restTime: 120,
        position: 2,
        sets: makeSets('exercise-2026-07-04-2', 'base', [
          [null, 12],
          [5, 10],
          [7.5, 8],
        ]),
      },
      {
        id: 'exercise-2026-07-04-3',
        slug: 'squat',
        restType: 'base',
        restTime: 150,
        position: 3,
        sets: makeSets('exercise-2026-07-04-3', 'base', [
          [55, 8],
          [60, 6],
          [65, 5],
          [65, 4],
        ]),
      },
    ],
  },
  {
    id: 'workout-2026-08-08',
    name: 'Верх и ноги',
    performedOn: '2026-08-08',
    review: 'Хорошее самочувствие.',
    nextNote: 'В следующей тренировке добавить подход.',
    exercises: [
      {
        id: 'exercise-2026-08-08-1',
        slug: 'medium-pull-up',
        restType: 'custom',
        restTime: null,
        position: 1,
        sets: makeSets('exercise-2026-08-08-1', 'custom', [
          [10, 7],
          [12.5, 6],
          [15, 5],
          [15, 4],
        ]),
      },
      {
        id: 'exercise-2026-08-08-2',
        slug: 'wide-push-up',
        restType: 'base',
        restTime: 90,
        position: 2,
        sets: makeSets('exercise-2026-08-08-2', 'base', [
          [7.5, 12],
          [10, 10],
          [10, 8],
        ]),
      },
      {
        id: 'exercise-2026-08-08-3',
        slug: 'goblet-squat',
        restType: 'base',
        restTime: 120,
        position: 3,
        sets: makeSets('exercise-2026-08-08-3', 'base', [
          [22, 10],
          [24, 8],
          [26, 6],
        ]),
      },
    ],
  },
  {
    id: 'workout-2026-09-05',
    name: 'Тяговый день',
    performedOn: '2026-09-05',
    review: 'Новый рабочий вес в подтягиваниях.',
    nextNote: 'Проверить вис на время.',
    exercises: [
      {
        id: 'exercise-2026-09-05-1',
        slug: 'wide-pull-up',
        restType: 'custom',
        restTime: null,
        position: 1,
        sets: makeSets('exercise-2026-09-05-1', 'custom', [
          [12.5, 7],
          [15, 6],
          [17.5, 5],
          [17.5, 4],
        ]),
      },
      {
        id: 'exercise-2026-09-05-2',
        slug: 'diamond-push-up',
        restType: 'base',
        restTime: 90,
        position: 2,
        sets: makeSets('exercise-2026-09-05-2', 'base', [
          [7.5, 12],
          [10, 10],
          [10, 8],
        ]),
      },
      {
        id: 'exercise-2026-09-05-3',
        slug: 'dead-hang',
        restType: 'base',
        restTime: 60,
        position: 3,
        sets: makeSets('exercise-2026-09-05-3', 'base', [
          [null, 1],
          [null, 1],
          [null, 1],
        ]),
      },
    ],
  },
  {
    id: 'workout-2026-10-10',
    name: 'Ноги и хват',
    performedOn: '2026-10-10',
    review: 'Приседания дались тяжелее обычного.',
    nextNote: 'Уменьшить объём и лучше выспаться.',
    exercises: [
      {
        id: 'exercise-2026-10-10-1',
        slug: 'medium-pull-up',
        restType: 'custom',
        restTime: null,
        position: 1,
        sets: makeSets('exercise-2026-10-10-1', 'custom', [
          [12.5, 7],
          [15, 6],
          [17.5, 5],
          [17.5, 4],
        ]),
      },
      {
        id: 'exercise-2026-10-10-2',
        slug: 'squat',
        restType: 'base',
        restTime: 150,
        position: 2,
        sets: makeSets('exercise-2026-10-10-2', 'base', [
          [60, 8],
          [65, 6],
          [70, 5],
          [70, 4],
        ]),
      },
      {
        id: 'exercise-2026-10-10-3',
        slug: 'hand-gripper',
        restType: 'custom',
        restTime: null,
        position: 3,
        sets: makeSets('exercise-2026-10-10-3', 'custom', [
          [null, 15],
          [null, 12],
          [null, 10],
        ]),
      },
    ],
  },
  {
    id: 'workout-2026-11-07',
    name: 'Пиковая тяга',
    performedOn: '2026-11-07',
    review: 'Лучшая тренировка месяца.',
    nextNote: 'Зафиксировать результат и не форсировать.',
    exercises: [
      {
        id: 'exercise-2026-11-07-1',
        slug: 'wide-pull-up',
        restType: 'custom',
        restTime: null,
        position: 1,
        sets: makeSets('exercise-2026-11-07-1', 'custom', [
          [15, 7],
          [17.5, 6],
          [20, 5],
          [20, 4],
        ]),
      },
      {
        id: 'exercise-2026-11-07-2',
        slug: 'forward-lean-dip',
        restType: 'base',
        restTime: 120,
        position: 2,
        sets: makeSets('exercise-2026-11-07-2', 'base', [
          [7.5, 10],
          [10, 8],
          [10, 6],
        ]),
      },
      {
        id: 'exercise-2026-11-07-3',
        slug: 'kettlebell-swing',
        restType: 'base',
        restTime: 120,
        position: 3,
        sets: makeSets('exercise-2026-11-07-3', 'base', [
          [20, 15],
          [24, 12],
          [24, 12],
        ]),
      },
    ],
  },
  {
    id: 'workout-2026-12-05',
    name: 'Закрытие цикла',
    performedOn: '2026-12-05',
    review: 'Качество техники на высоком уровне.',
    nextNote: 'Начать новый цикл с меньших весов.',
    exercises: [
      {
        id: 'exercise-2026-12-05-1',
        slug: 'medium-pull-up',
        restType: 'custom',
        restTime: null,
        position: 1,
        sets: makeSets('exercise-2026-12-05-1', 'custom', [
          [15, 7],
          [17.5, 6],
          [20, 5],
          [20, 4],
        ]),
      },
      {
        id: 'exercise-2026-12-05-2',
        slug: 'diamond-push-up',
        restType: 'base',
        restTime: 90,
        position: 2,
        sets: makeSets('exercise-2026-12-05-2', 'base', [
          [10, 12],
          [12.5, 10],
          [12.5, 8],
        ]),
      },
      {
        id: 'exercise-2026-12-05-3',
        slug: 'plank',
        restType: 'custom',
        restTime: null,
        position: 3,
        sets: makeSets('exercise-2026-12-05-3', 'custom', [
          [null, 1],
          [null, 1],
          [null, 1],
        ]),
      },
    ],
  },
]

export const getExerciseChartData = (slug: ExerciseSlug): ExerciseChartPoint[] => {
  const sessions = MOCK_WORKOUTS.flatMap((workout) => {
    const exercise = workout.exercises.find((item) => item.slug === slug)
    if (!exercise) {
      return []
    }

    const totalWeight = exercise.sets.reduce((sum, set) => sum + (set.weight ?? 0), 0)
    const volume = exercise.sets.reduce(
      (sum, set) => sum + (set.weight ?? 0) * (set.repetitions ?? 0),
      0,
    )

    return [
      {
        performedOn: workout.performedOn,
        setsCount: exercise.sets.length,
        totalWeight,
        volume,
      },
    ]
  }).sort((first, second) => first.performedOn.localeCompare(second.performedOn))

  const maxVolume = sessions.reduce((max, session) => Math.max(max, session.volume), 1)

  return sessions.map(({ volume, ...session }) => ({
    ...session,
    averageQuality: Math.round((volume / maxVolume) * 100),
  }))
}
