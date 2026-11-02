import { z } from 'zod'

const SCRIPT_GROUPS: string[][] = [
  ['Latin'],
  ['Cyrillic'],
  ['Greek'],
  ['Arabic'],
  ['Hebrew'],
  ['Armenian'],
  ['Georgian'],
  ['Devanagari'],
  ['Bengali'],
  ['Tamil'],
  ['Thai'],
  ['Hangul'],
  ['Han', 'Hiragana', 'Katakana'],
]

const LOGIN_REGEXES = SCRIPT_GROUPS.map(
  (group) => new RegExp(`^[${group.map((s) => `\\p{scx=${s}}`).join('')}\\p{N}_]+$`, 'u'),
)

export const RegisterSchema = z
  .object({
    login: z
      .string()
      .min(3, 'Login must be at least 3 characters long')
      .max(32, 'Login must be at most 32 characters long')
      .transform((v) => v.normalize('NFKC'))
      .refine((v) => LOGIN_REGEXES.some((re) => re.test(v)), {
        message:
          'Login may only contain letters from a single alphabet, digits, and _ (mixing, for example, Latin and Cyrillic is not allowed)',
      }),
    password: z
      .string()
      .min(8, 'Password must be at least 8 characters long')
      .max(128, 'Password must be at most 128 characters long'),
    confirmPassword: z.string().min(1, 'Please confirm your password'),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  })

export type Register = z.infer<typeof RegisterSchema>
