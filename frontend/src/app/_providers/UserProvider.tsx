'use client'

import { createContext, useContext, useState } from 'react'

interface UserContextType {
  user: string | null
  setUser: (user: string) => void
}

const UserContext = createContext<UserContextType | null>(null)

export function UserProvider({
  children,
  initialUser,
}: {
  children: React.ReactNode
  initialUser: string | null
}) {
  const [user, setUser] = useState<string | null>(initialUser)

  return (
    <UserContext.Provider value={{ user, setUser }}>
      {children}
    </UserContext.Provider>
  )
}

export function useUser() {
  const context = useContext(UserContext)
  if (!context) {
    throw new Error('useUser must be used within a UserProvider')
  }
  return context
}
