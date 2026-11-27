import z from 'zod'

import { locales } from '@/shared/config/i18n/config'

export const LocaleChangeSchema = z.object({
  locale: z.enum(locales),
})

export type LocaleChange = z.infer<typeof LocaleChangeSchema>
