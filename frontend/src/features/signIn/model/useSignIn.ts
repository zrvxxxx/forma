import { useRouter } from 'next/navigation'
import type { UseFormSetError } from 'react-hook-form'

import api from '@/shared/api/api'

import type { SignIn } from './SignInSchema'

const useSignIn = (setError: UseFormSetError<SignIn>) => {
  const router = useRouter()

  const onSubmit = async (data: SignIn) => {
    const response = await api('auth/login', {
      method: 'POST',
      body: JSON.stringify(data),
    })

    if (!response.success) {
      setError('root.server', { message: 'неверный логин или пароль' })

      return
    }

    router.push('/')
  }

  return {
    onSubmit,
  }
}

export default useSignIn
