import { createZodDto } from 'nestjs-zod';
import z from 'zod';

export const GetSchema = z.object({
  lang: z.enum(['en', 'ru']).default('en'),
});

export class Get extends createZodDto(GetSchema) {}
