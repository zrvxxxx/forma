import { z } from 'zod'

export const createSignInSchema = (t: (key: string) => string) =>
  z.object({
    login: z
      .string()
      .trim()
      .min(1, t('enterLogin'))
      .transform((v) => v.normalize('NFKC')),
    password: z.string().min(1, t('enterPassword')),
  })

export type SignIn = z.infer<ReturnType<typeof createSignInSchema>>
