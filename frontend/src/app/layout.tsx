import { Roboto } from 'next/font/google'

import { getMe } from '@/entities/user/lib/getMe'
import { ThemeProvider } from '@/features/themeSwitch'
import '@/shared/styles/globals.scss'

import QueryProvider from './_providers/QueryProvider'
import { UserProvider } from './_providers/UserProvider'

const roboto = Roboto({
  weight: ['400'],
})

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const user = await getMe()

  return (
    <html lang="en" suppressHydrationWarning>
      <body className={roboto.className}>
        <QueryProvider>
          <ThemeProvider>
            <UserProvider initialUser={user}>{children}</UserProvider>
          </ThemeProvider>
        </QueryProvider>
      </body>
    </html>
  )
}
