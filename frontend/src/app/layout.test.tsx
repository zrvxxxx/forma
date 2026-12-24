import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it, vi } from 'vitest'

import { useUser } from './_providers/UserProvider'
import DashboardLayout from './layout'

vi.mock('next/font/google', () => ({
  Roboto: () => ({ className: 'roboto-font' }),
}))

vi.mock('next-intl', () => ({
  NextIntlClientProvider: ({
    children,
    messages,
  }: {
    children: React.ReactNode
    messages: Record<string, string>
  }) => (
    <div data-testid="intl-provider" data-messages={JSON.stringify(messages)}>
      {children}
    </div>
  ),
}))

vi.mock('next-intl/server', () => ({
  getLocale: async () => 'ru',
  getMessages: async () => ({ common: { save: 'Сохранить' } }),
}))

vi.mock('@/entities/user/lib/getMe', () => ({
  getMe: async () => ({ user: 'Alice', csrfToken: 'c1' }),
}))

vi.mock('@/features/themeSwitch', () => ({
  ThemeProvider: ({ children }: { children: React.ReactNode }) => (
    <div data-testid="theme-provider">{children}</div>
  ),
}))

const Consumer = () => {
  const { user } = useUser()

  return <span data-testid="current-user">{user}</span>
}

describe('DashboardLayout', () => {
  it('renders the document shell with locale, messages and initial user', async () => {
    const element = await DashboardLayout({ children: <Consumer /> })
    const html = renderToStaticMarkup(element)

    expect(html).toContain('<html lang="ru">')
    expect(html).toContain('class="roboto-font"')
    expect(html).toContain('data-testid="intl-provider"')
    expect(html).toContain('&quot;save&quot;:&quot;Сохранить&quot;')
    expect(html).toContain('data-testid="theme-provider"')
    expect(html).toContain('data-testid="current-user">Alice</span>')
  })
})
