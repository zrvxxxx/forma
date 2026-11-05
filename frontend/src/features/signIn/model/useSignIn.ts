import { useRouter } from 'next/navigation'

import api from '@/shared/api/api'

import type { SignIn } from './SignInSchema'

const useSignIn = () => {
  const router = useRouter()

  const onSubmit = async (data: SignIn) => {
    const response = await api('auth/login', {
      method: 'POST',
      body: JSON.stringify(data),
    })

    if (!response.success) {
      return
    }

    router.push('/')
  }

  return {
    onSubmit,
  }
}

export default useSignIn
