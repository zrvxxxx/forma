import z from 'zod'

export const ExerciseAddModalSchema = z.object({
  exercise: z.string().min(1).max(40)
})

export type ExerciseAddModal = z.infer<typeof ExerciseAddModalSchema>