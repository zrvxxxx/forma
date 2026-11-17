import { cookies } from 'next/headers'
import { getRequestConfig } from 'next-intl/server'

import { defaultLocale } from './config'

export default getRequestConfig(async () => {
  const locale = (await cookies()).get('NEXT_LOCALE')?.value || defaultLocale

  return {
    locale,
    messages: (await import(`./messages/${locale}.json`)).default,
  }
})
