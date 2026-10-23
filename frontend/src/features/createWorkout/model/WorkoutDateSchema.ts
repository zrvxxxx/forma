import { z } from 'zod'

export const WorkoutDateSchema = z
  .object({
    day: z
      .string()
      .regex(/^\d{1,2}$/, 'Только цифры')
      .refine((v) => Number(v) >= 1 && Number(v) <= 31, 'День: от 1 до 31'),
    month: z
      .string()
      .regex(/^\d{1,2}$/, 'Только цифры')
      .refine((v) => Number(v) >= 1 && Number(v) <= 12, 'Месяц: от 1 до 12'),
    year: z
      .string()
      .regex(/^\d{4}$/, 'Год: 4 цифры')
      .refine((v) => Number(v) >= 1900 && Number(v) <= 2100, 'Год: от 1900 до 2100'),
  })
  .refine(
    ({ day, month, year }) => {
      const d = Number(day)
      const m = Number(month)
      const y = Number(year)
      const date = new Date(y, m - 1, d)
      return date.getFullYear() === y && date.getMonth() === m - 1 && date.getDate() === d
    },
    { message: 'Такой даты не существует', path: ['day'] },
  )

export type WorkoutDate = z.infer<typeof WorkoutDateSchema>
