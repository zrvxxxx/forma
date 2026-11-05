import { render } from '@testing-library/react'
import type { UseFormRegister } from 'react-hook-form'
import { describe, expect, it, vi } from 'vitest'

import Input from './Input'

vi.mock('react-hook-form', () => ({
  useForm: () => ({
    register: vi.fn(() => ({ onChange: vi.fn(), onBlur: vi.fn(), name: 'login', ref: vi.fn() })),
    handleSubmit: vi.fn(),
  }),
}))

describe('Input', () => {
  it('renders input with given props', () => {
    const register = vi.fn(() => ({
      onChange: vi.fn(),
      onBlur: vi.fn(),
      name: 'login',
      ref: vi.fn(),
    })) as UseFormRegister<{ login: any } & { login: any } & { login: any } & { login: any }>

    const { container } = render(
      <Input
        register={register}
        name="login"
        id="sign-in-login"
        type="text"
        placeholder="e.g. egor"
        autoComplete="username"
      />,
    )

    const input = container.querySelector('#sign-in-login') as HTMLInputElement
    expect(input).not.toBeNull()
    expect(input).toHaveAttribute('type', 'text')
    expect(input).toHaveAttribute('placeholder', 'e.g. egor')
    expect(input).toHaveAttribute('autocomplete', 'username')
  })
})
