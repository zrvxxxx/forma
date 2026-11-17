import 'server-only'
import { cookies } from 'next/headers'
import { cache } from 'react'

export const getMe = cache(async () => {
  const sid = (await cookies()).get('connect.sid')?.value
  if (!sid) {
    return null
  }

  const res = await fetch(`${process.env.API_URL}/users/me`, {
    headers: { Cookie: `connect.sid=${sid}` },
    cache: 'no-store',
  })

  if (res.status === 401) {
    return null
  }
  if (!res.ok) {
    throw new Error('Не удалось получить пользователя')
  }

  const { data } = await res.json()

  return data.name
})
