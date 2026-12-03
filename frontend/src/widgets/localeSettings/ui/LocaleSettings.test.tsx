import { render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'

import LocaleSettings from './LocaleSettings'

vi.mock('@/features/changeLocale', () => ({
  LocaleChange: () => <select id="language-select" aria-label="locale" />,
}))

describe('LocaleSettings', () => {
  it('renders the section heading, caption, label and locale control', () => {
    render(<LocaleSettings />)

    expect(screen.getByRole('heading', { name: 'title' })).toBeInTheDocument()
    expect(screen.getByText('caption')).toBeInTheDocument()
    expect(screen.getByText('Language')).toBeInTheDocument()
    expect(screen.getByLabelText('Language')).toHaveAttribute('id', 'language-select')
  })
})
