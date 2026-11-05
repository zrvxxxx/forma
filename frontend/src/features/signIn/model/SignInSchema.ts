import { z } from 'zod'

export const SignInSchema = z.object({
  login: z
    .string()
    .trim()
    .min(1, 'Введите логин')
    .transform((v) => v.normalize('NFKC')),
  password: z.string().min(1, 'Введите пароль'),
})

export type schema = z.infer<typeof SignInSchema>

export type SignIn = schema & {
  server?: string
}

