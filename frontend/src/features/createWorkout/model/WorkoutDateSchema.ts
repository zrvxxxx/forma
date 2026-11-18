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
    .refine(
      ({ day, month, year }) => {
        const d = Number(day)
        const m = Number(month)
        const y = Number(year)
        const date = new Date(y, m - 1, d)
        return date.getFullYear() === y && date.getMonth() === m - 1 && date.getDate() === d
      },
      { message: t('dateDoesNotExist') },
    )

export type WorkoutDate = z.infer<ReturnType<typeof createWorkoutDateSchema>>
