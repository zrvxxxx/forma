import z from "zod";

export const createWorkoutNameSchema = z.object({
  name: z.string().min(1).max(5)
})

export type CreateWorkoutName = z.infer<typeof createWorkoutNameSchema>
