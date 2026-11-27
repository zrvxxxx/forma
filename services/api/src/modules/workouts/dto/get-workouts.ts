import { createZodDto } from 'nestjs-zod'
import z from 'zod'

const intParam = z.string().regex(/^\d+$/, 'Must be a number').transform(Number)

export const GetWorkoutsSchema = z.object({
  limit: intParam.pipe(z.number().min(1).max(100)).default(20),
  cursor: z.string().min(1).max(512).optional(),
  lang: z.enum(['en', 'ru']).default('en'),
})

export class GetWorkouts extends createZodDto(GetWorkoutsSchema) {}
