import { Roboto } from 'next/font/google'

import { ThemeProvider } from '@/features/themeSwitch'

import '@/shared/styles/globals.scss'
import { UserProvider } from './_providers/UserProvider'

const roboto = Roboto({
  weight: ['400'],
})

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const user = 'oleg'

  return (
    <html lang="en" suppressHydrationWarning>
      <body className={roboto.className}>
        <ThemeProvider>
          <UserProvider initialUser={user}>
            {children}
          </UserProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
