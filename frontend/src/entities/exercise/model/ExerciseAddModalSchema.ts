import z from 'zod'

export const ExerciseAddModalSchema = z.object({
  name: z.string().min(1, 'минимум один символ').max(40, 'не более сорока символов'),
  timeMode: z.enum(['base', 'custom']),
})

export type ExerciseAddModal = z.infer<typeof ExerciseAddModalSchema>
