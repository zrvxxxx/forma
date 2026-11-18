import { z } from 'zod';

export const GetSchema = z.object({
  lang: z.enum(['en', 'ru'], 'неверный параметр языка'),
});

export type Get = z.infer<typeof GetSchema>;

