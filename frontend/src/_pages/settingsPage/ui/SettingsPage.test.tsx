import { render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'

vi.mock('next/link', () => ({
  default: ({ children, ...props }: { children: React.ReactNode; href?: string }) => (
    <a {...props}>{children}</a>
  ),
}))

vi.mock('@/widgets/profileSettings', () => ({
  default: () => <div data-testid="profile-settings" />,
}))
vi.mock('@/widgets/themeSettings', () => ({
  default: () => <div data-testid="theme-settings" />,
}))
vi.mock('@/widgets/localeSettings', () => ({
  default: () => <div data-testid="locale-settings" />,
}))

import SettingsPage from './SettingsPage'

describe('SettingsPage', () => {
  it('renders the page header and all settings sections', () => {
    render(<SettingsPage />)

    expect(screen.getByRole('heading', { level: 1, name: 'Settings' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Back' })).toHaveAttribute('href', '/')
    expect(screen.getByTestId('profile-settings')).toBeInTheDocument()
    expect(screen.getByTestId('theme-settings')).toBeInTheDocument()
    expect(screen.getByTestId('locale-settings')).toBeInTheDocument()
  })
})
