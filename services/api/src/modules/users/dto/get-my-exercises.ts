import { createZodDto } from "nestjs-zod";
import z from "zod";

export const GetMyExercisesSchema = z.object({
  lang: z.enum(['en', 'ru']).default('en')
})

export class GetMyExercises extends createZodDto(GetMyExercisesSchema) {}
