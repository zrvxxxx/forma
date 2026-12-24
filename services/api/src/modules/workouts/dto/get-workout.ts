import { createZodDto } from 'nestjs-zod'
import z from 'zod'

export const GetWorkoutSchema = z.object({
  lang: z.enum(['en', 'ru']).default('en'),
})

export class GetWorkout extends createZodDto(GetWorkoutSchema) {}
