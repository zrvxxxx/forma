import { render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'

import ThemeProvider from './ThemeProvider'

const { themeProps } = vi.hoisted(() => ({
  themeProps: {} as {
    attribute?: string
    defaultTheme?: string
    themes?: string[]
    enableSystem?: boolean
  },
}))

vi.mock('next-themes', () => ({
  ThemeProvider: ({
    children,
    ...props
  }: {
    children: React.ReactNode
    attribute?: string
    defaultTheme?: string
    themes?: string[]
    enableSystem?: boolean
  }) => {
    Object.assign(themeProps, props)

    return <div data-testid="theme-provider">{children}</div>
  },
}))

describe('ThemeProvider', () => {
  it('renders children with the configured themes', () => {
    render(
      <ThemeProvider>
        <span>content</span>
      </ThemeProvider>,
    )

    expect(screen.getByText('content')).toBeInTheDocument()
    expect(themeProps).toMatchObject({
      attribute: 'data-theme',
      defaultTheme: 'dark',
      themes: ['light', 'dark'],
      enableSystem: true,
    })
  })
})
