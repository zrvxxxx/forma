import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import LocaleChange from './LocaleChange'

const { setUserLocale, invalidateQueries } = vi.hoisted(() => ({
  setUserLocale: vi.fn(),
  invalidateQueries: vi.fn(),
}))

vi.mock('next-intl', () => ({ useLocale: () => 'ru' }))
vi.mock('@/shared/config/i18n/actions', () => ({ setUserLocale }))
vi.mock('@tanstack/react-query', () => ({
  useQueryClient: () => ({ invalidateQueries }),
}))

describe('LocaleChange', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('lists the current locale first', () => {
    render(<LocaleChange />)

    const options = within(screen.getByRole('combobox')).getAllByRole('option')

    expect(options.map((option) => option.textContent)).toEqual(['Русский', 'English'])
  })

  it('persists the selected locale and refreshes exercises', async () => {
    const user = userEvent.setup()
    render(<LocaleChange />)

    await user.selectOptions(screen.getByRole('combobox'), 'en')

    expect(setUserLocale).toHaveBeenCalledWith('en')
    expect(invalidateQueries).toHaveBeenCalledWith({ queryKey: ['exercises'] })
  })
})
