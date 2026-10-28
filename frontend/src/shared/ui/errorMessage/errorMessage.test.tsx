import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import ErrorMessage from './ErrorMessage'

describe('ErrorMessage', () => {
  it('renders nothing when there is no error message', () => {
    const { container } = render(<ErrorMessage id="error" errorMessage={undefined} />)

    expect(container.querySelector('[role="alert"]')).toBeNull()
  })

  it('renders alert with error message and icon', () => {
    const { container } = render(<ErrorMessage id="error" errorMessage="Поле неверно" />)

    const alert = screen.getByRole('alert')
    expect(alert).toHaveAttribute('id', 'error')
    expect(alert).toHaveTextContent('Поле неверно')
    expect(container.querySelector('svg')).not.toBeNull()
  })
})
