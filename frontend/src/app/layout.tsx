import { Roboto } from 'next/font/google'

import { ThemeProvider } from '@/features/themeSwitch'

import '@/shared/styles/globals.scss'

const roboto = Roboto({
  weight: ['400'],
})

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={roboto.className}>
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
