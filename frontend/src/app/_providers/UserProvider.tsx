'use client'

import { createContext, useCallback, useContext, useEffect, useState } from 'react'

import { syncCsrfToken } from '@/shared/api/api'

interface UserContextType {
  user: string | null
  setUser: (data: { user: string; csrfToken: string }) => void
}

const UserContext = createContext<UserContextType | null>(null)

export function UserProvider({
  children,
  initialData,
}: {
  children: React.ReactNode
  initialData: { user: string; csrfToken: string } | null
}) {
  const [user, setUserState] = useState<string | null>(initialData?.user ?? null)

  useEffect(() => {
    if (initialData?.csrfToken) {
      syncCsrfToken(initialData.csrfToken)
    }
  }, [initialData])

  const setUser = useCallback((data: { user: string; csrfToken: string }) => {
    syncCsrfToken(data.csrfToken)
    setUserState(data?.user)
  }, [])

  return <UserContext.Provider value={{ user, setUser }}>{children}</UserContext.Provider>
}

export function useUser() {
  const context = useContext(UserContext)
  if (!context) {
    throw new Error('useUser must be used within a UserProvider')
  }
  return context
}
