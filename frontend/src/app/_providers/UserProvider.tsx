'use client'

import { createContext, useContext, useState } from 'react'

import { syncCsrfToken } from '@/shared/api/api'

interface UserContextType {
  user: string | null
  setUser: (data: { user: string, csrfToken: string }) => void
}

const UserContext = createContext<UserContextType | null>(null)

export function UserProvider({
  children,
  initialUser,
}: {
  children: React.ReactNode
  initialUser: string | null
}) {
  const [user, setUserState] = useState<string | null>(initialUser)

  const setUser = (data: { user: string, csrfToken: string }) => {
    syncCsrfToken(data?.csrfToken ?? '')
    setUserState(data?.user ?? null)
  }

  return <UserContext.Provider value={{ user, setUser }}>{children}</UserContext.Provider>
}

export function useUser() {
  const context = useContext(UserContext)
  if (!context) {
    throw new Error('useUser must be used within a UserProvider')
  }
  return context
}
