import { z } from 'zod'

export const createWorkoutDateSchema = (t: (key: string) => string) =>
  z
    .object({
      day: z
        .string()
        .regex(/^\d{1,2}$/, t('onlyDigits'))
        .refine((v) => Number(v) >= 1 && Number(v) <= 31, t('day1To31')),
      month: z
        .string()
        .regex(/^\d{1,2}$/, t('onlyDigits'))
        .refine((v) => Number(v) >= 1 && Number(v) <= 12, t('month1To12')),
      year: z
        .string()
        .regex(/^\d{4}$/, t('year4Digits'))
        .refine((v) => Number(v) >= 1900 && Number(v) <= 2100, t('year1900To2100')),
    })
    .superRefine(({ day, month, year }, ctx) => {
      const d = Number(day)
      const m = Number(month)
      const y = Number(year)

      const date = new Date(y, m - 1, d)
      const isValidDate =
        date.getFullYear() === y && date.getMonth() === m - 1 && date.getDate() === d

      if (!isValidDate) {
        ctx.addIssue({
          code: 'custom',
          message: t('dateDoesNotExist'),
          path: ['root'],
        })
        return
      }

      const inputDate = `${String(year).padStart(4, '0')}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`
      const localToday = new Date().toLocaleDateString('en-CA')

      if (inputDate > localToday) {
        ctx.addIssue({
          code: 'custom',
          message: 'Дата не может быть в будущем',
          path: ['root'],
        })
      }
    })

export type WorkoutDate = z.infer<ReturnType<typeof createWorkoutDateSchema>>
