import 'server-only'

import { cookies } from 'next/headers'
import { cache } from 'react'

import userApi from '../api/userApi'

export const getMe = cache(async () => {
  const sid = (await cookies()).get('connect.sid')?.value
  if (!sid) {
    return null
  }

  try {
    const res = await userApi.me({
      headers: { Cookie: `connect.sid=${sid}` },
      cache: 'no-store',
    })

    const { success, data } = await res.json()

    if (!success) {
      return null
    }

    return {
      user: data.user.name as string,
      csrfToken: data.csrfToken as string,
    }
  } catch {
    return null
  }
})
