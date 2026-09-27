import z from "zod";

export const SetInputSchema = z.object({
  input: z.string().min(1).max(25)
})

export type SetInput = z.infer<typeof SetInputSchema>