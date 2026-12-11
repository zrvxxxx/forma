import { createZodDto } from 'nestjs-zod'
import { z } from 'zod'

const name = z
  .string()
  .trim()
  .min(1, 'Имя не может быть пустым')
  .max(40, 'Максимум 40 символов')
  .nullable()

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
    return dt.getUTCFullYear() === y && dt.getUTCMonth() === m - 1 && dt.getUTCDate() === d
  }, 'Такой даты не существует')
  .refine((date) => {
    const maxTimezoneNow = new Date(Date.now() + 14 * 60 * 60 * 1000)
    const maxAllowedDate = maxTimezoneNow.toISOString().split('T')[0]

    return date <= maxAllowedDate
  }, 'Дата не может быть в будущем')

const optionalText = z
  .string()
  .trim()
  .max(500)
  .nullish()
  .transform((s) => (s ? s : null))

const setSchema = z
  .object({
    repetitions: z.number().int().min(1).max(32767).nullable(),
    weight: z
      .number()
      .min(0)
      .max(99999.99)
      .refine((n) => Math.abs(n * 100 - Math.round(n * 100)) < 1e-9, {
        message: 'Не больше 2 знаков после запятой',
      })
      .nullable(),
    restTime: restTime.optional(),
  })
  .refine((data) => data.repetitions !== null || data.weight !== null, {
    message: 'Нужно указать повторения или вес',
  })

const exerciseSchema = z
  .object({
    slug: z.string().trim().min(1).max(50),
    timeMode: z.enum(['base', 'custom']),
    restTime: restTime.optional(),
    sets: z.array(setSchema).min(1).max(50),
  })
  .superRefine((e, ctx) => {
    if (e.timeMode === 'base') {
      if (e.restTime === undefined) {
        ctx.addIssue({
          code: 'custom',
          path: ['restTime'],
          message: 'Для base нужно время отдыха упражнения',
        })
      }
      e.sets.forEach((s, i) => {
        if (s.restTime !== undefined) {
          ctx.addIssue({
            code: 'custom',
            path: ['sets', i, 'restTime'],
            message: 'Для base у подхода времени быть не должно',
          })
        }
      })
    } else {
      if (e.restTime !== undefined) {
        ctx.addIssue({
          code: 'custom',
          path: ['restTime'],
          message: 'Для custom время задаётся у подходов',
        })
      }
      e.sets.forEach((s, i) => {
        if (s.restTime === undefined) {
          ctx.addIssue({
            code: 'custom',
            path: ['sets', i, 'restTime'],
            message: 'Нужно время отдыха подхода',
          })
        }
      })
    }
  })

export const CreateWorkoutSchema = z.object({
  name: name,
  date: isoDate,
  review: optionalText,
  nextNote: optionalText,
  exercises: z.array(exerciseSchema).min(1).max(50),
})

export class CreateWorkout extends createZodDto(CreateWorkoutSchema) {}
