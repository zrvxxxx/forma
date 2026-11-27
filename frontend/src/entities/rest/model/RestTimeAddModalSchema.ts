import { z } from 'zod'

export const createRestTimeAddModalSchema = (t: (key: string) => string) => {
  const timeUnit = z
    .string()
    .regex(/^\d+$/, t('onlyDigits'))
    .refine((v) => Number(v) >= 0 && Number(v) <= 59, {
      message: t('valueFrom0To59'),
    })

  return z.object({
    minutes: timeUnit,
    seconds: timeUnit,
  })
}

export type RestTimeAddModal = z.infer<ReturnType<typeof createRestTimeAddModalSchema>>
