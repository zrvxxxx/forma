import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import { syncCsrfToken } from '@/shared/api/api'

import { UserProvider, useUser } from './UserProvider'

vi.mock('@/shared/api/api', () => ({ syncCsrfToken: vi.fn() }))

const syncMock = vi.mocked(syncCsrfToken)

const Consumer = () => {
  const { user, setUser } = useUser()

  return (
    <>
      <span>{user ?? 'none'}</span>
      <button onClick={() => setUser({ user: 'Bob', csrfToken: 'c2' })}>set</button>
    </>
  )
}

describe('UserProvider', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('throws when useUser is used outside the provider', () => {
    const Broken = () => {
      useUser()
      return null
    }

    expect(() => render(<Broken />)).toThrow('useUser must be used within a UserProvider')
  })

  it('uses the initial user and syncs the initial csrf token', async () => {
    render(
      <UserProvider initialData={{ user: 'Alice', csrfToken: 'c1' }}>
        <Consumer />
      </UserProvider>,
    )

    expect(screen.getByText('Alice')).toBeInTheDocument()
    await waitFor(() => expect(syncMock).toHaveBeenCalledWith('c1'))
  })

  it('renders no user without initial data', () => {
    render(
      <UserProvider initialData={null}>
        <Consumer />
      </UserProvider>,
    )

    expect(screen.getByText('none')).toBeInTheDocument()
  })

  it('updates the user and syncs the csrf token on setUser', async () => {
    const user = userEvent.setup()
    render(
      <UserProvider initialData={null}>
        <Consumer />
      </UserProvider>,
    )

    await user.click(screen.getByRole('button', { name: 'set' }))

    expect(screen.getByText('Bob')).toBeInTheDocument()
    expect(syncMock).toHaveBeenCalledWith('c2')
  })
})
