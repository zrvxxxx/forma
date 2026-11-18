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

export const createSignUpSchema = (t: (key: string) => string) =>
  z
    .object({
      name: z
        .string()
        .min(3, t('nameMin3'))
        .max(32, t('nameMax32'))
        .transform((v) => v.normalize('NFKC'))
        .refine((v) => LOGIN_REGEXES.some((re) => re.test(v)), {
          message: t('nameSingleAlphabet'),
        }),
      password: z.string().min(8, t('passwordMin8')).max(128, t('passwordMax128')),
      confirmPassword: z.string().min(1, t('confirmPasswordRequired')),
    })
    .refine((data) => data.password === data.confirmPassword, {
      message: t('passwordsDoNotMatch'),
      path: ['confirmPassword'],
    })

export type SignUp = z.infer<ReturnType<typeof createSignUpSchema>>
