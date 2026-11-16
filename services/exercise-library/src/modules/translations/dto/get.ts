import z from 'zod';

export const GetSchema = z.object({
  lang: z.enum(['en', 'ru']).default('ru'),
});

export type Get = z.infer<typeof GetSchema>;
