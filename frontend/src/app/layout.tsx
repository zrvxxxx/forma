import { Roboto } from 'next/font/google'
import { NextIntlClientProvider } from 'next-intl'
import { getLocale, getMessages } from 'next-intl/server'

import { getMe } from '@/entities/user/lib/getMe'
import { ThemeProvider } from '@/features/themeSwitch'
import '@/shared/styles/globals.scss'

import QueryProvider from './_providers/QueryProvider'
import { UserProvider } from './_providers/UserProvider'

const roboto = Roboto({
  weight: ['400'],
})

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const locale = await getLocale()
  const messages = await getMessages()

  const data = await getMe()

  return (
    <html lang={locale} suppressHydrationWarning>
      <body className={roboto.className}>
        <QueryProvider>
          <NextIntlClientProvider messages={messages}>
            <ThemeProvider>
              <UserProvider initialUser={data}>{children}</UserProvider>
            </ThemeProvider>
          </NextIntlClientProvider>
        </QueryProvider>
      </body>
    </html>
  )
}
