import z from 'zod'

export const ExerciseAddModalSchema = z.object({
  exercise: z.string().min(1).max(40),
  timeMode: z.enum(['base', 'custom']),
})

export type ExerciseAddModal = z.infer<typeof ExerciseAddModalSchema>
