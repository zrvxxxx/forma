import { Roboto } from 'next/font/google'

import '@/shared/styles/globals.scss'

const roboto = Roboto({
  weight: ["400"]
})

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={ roboto.className }>
        {children}
      </body>
    </html>
  )
}