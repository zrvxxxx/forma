import { z } from 'zod'

const restTime = z
  .string()
  .regex(/^[0-5]?\d:[0-5]\d$/, 'Формат м:сс, максимум 59:59')
  .transform((s) => {
    const [m, sec] = s.split(':').map(Number)
    return m * 60 + sec
  })

const isoDate = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/, 'Формат ГГГГ-ММ-ДД')
  .refine((s) => {
    const [y, m, d] = s.split('-').map(Number)
    const dt = new Date(Date.UTC(y, m - 1, d))
    return (
      dt.getUTCFullYear() === y &&
      dt.getUTCMonth() === m - 1 &&
      dt.getUTCDate() === d
    )
  }, 'Такой даты не существует')

const setSchema = z.object({
  repetitions: z.number().int().min(1).max(32767),
  weight: z
    .number()
    .min(0)
    .max(99999.99)
    .refine((n) => Math.round(n * 100) === n * 100 || Number.isInteger(n * 100), {
      message: 'Не больше 2 знаков после запятой',
    })
    .nullable(),
})

const exerciseSchema = z.object({
  name: z.string().trim().min(1).max(100),
  timeMode: z.enum(['base', 'custom']),
  restTime: restTime.optional(),
  sets: z.array(setSchema).min(1).max(50),
})

const optionalText = z
  .string()
  .trim()
  .max(500)
  .nullish()
  .transform((s) => (s ? s : null))

export const CreateWorkoutSchema = z
  .object({
    date: isoDate,
    review: optionalText,
    nextNote: optionalText,
    restTime: restTime.optional(),
    exercises: z.array(exerciseSchema).min(1).max(50),
  })
  .superRefine((w, ctx) => {
    const modes = new Set(w.exercises.map((e) => e.timeMode))
    if (modes.size > 1) {
      ctx.addIssue({
        code: 'custom',
        path: ['exercises'],
        message: 'У всех упражнений должен быть одинаковый timeMode',
      })
      return
    }

    const mode = w.exercises[0].timeMode

    if (mode === 'base' && w.restTime === undefined) {
      ctx.addIssue({ code: 'custom', path: ['restTime'], message: 'Для base нужно время отдыха тренировки' })
    }
    if (mode === 'custom' && w.restTime !== undefined) {
      ctx.addIssue({ code: 'custom', path: ['restTime'], message: 'Для custom время задаётся у упражнений' })
    }

    w.exercises.forEach((e, i) => {
      if (mode === 'custom' && e.restTime === undefined) {
        ctx.addIssue({ code: 'custom', path: ['exercises', i, 'restTime'], message: 'Нужно время отдыха' })
      }
      if (mode === 'base' && e.restTime !== undefined) {
        ctx.addIssue({ code: 'custom', path: ['exercises', i, 'restTime'], message: 'Для base у упражнения времени быть не должно' })
      }
    })
  })

export type CreateWorkout = z.output<typeof CreateWorkoutSchema>
