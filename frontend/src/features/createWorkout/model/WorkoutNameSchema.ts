import { z } from 'zod'

export const createWorkoutNameSchema = (t: (key: string) => string) =>
  z.object({
    name: z.string().min(1, t('nameMin1')).max(40, t('nameMax40')),
  })

export type CreateWorkoutName = z.infer<ReturnType<typeof createWorkoutNameSchema>>
