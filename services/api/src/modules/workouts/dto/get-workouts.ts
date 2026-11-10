import z from 'zod'

const intParam = z.string().regex(/^\d+$/, 'Must be a number').transform(Number)

export const GetWorkoutsSchema = z.object({
  limit: intParam.pipe(z.number().min(1).max(100)).default(20),
  offset: intParam.pipe(z.number().min(0).max(100)).default(20),
})

export type GetWorkouts = z.infer<typeof GetWorkoutsSchema>
