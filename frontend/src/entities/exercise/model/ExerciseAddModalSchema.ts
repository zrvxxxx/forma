import z from 'zod'

export const createExerciseAddModalSchema = (t: (key: string) => string) =>
  z.object({
    name: z.string().min(1, t('minOneChar')),
    timeMode: z.enum(['base', 'custom']),
  })

export type ExerciseAddModal = z.infer<ReturnType<typeof createExerciseAddModalSchema>>
