import { createZodDto } from "nestjs-zod";
import z from "zod";

export const GetExercisesSchema = z.object({
  slug: z.string()
})

export class GetExercises extends createZodDto(GetExercisesSchema) {}
