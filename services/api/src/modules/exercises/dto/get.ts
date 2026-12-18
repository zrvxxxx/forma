import { createZodDto } from 'nestjs-zod';
import { z } from 'zod';

export const GetSchema = z.object({
  lang: z.enum(['en', 'ru'], 'неверный параметр языка'),
  include: z.enum(['groups'], 'неверный параметр include').optional(),
});

export class Get extends createZodDto(GetSchema) {}
