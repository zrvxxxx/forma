import { useRouter } from 'next/navigation'
import type { UseFormSetError } from 'react-hook-form'

import { useUser } from '@/app/_providers/UserProvider'
import api from '@/shared/api/api'

import type { SignIn } from './SignInSchema'

const useSignIn = (setError: UseFormSetError<SignIn>) => {
  const router = useRouter()

  const { setUser } = useUser()

  const onSubmit = async (data: SignIn) => {
    const response = await api('auth/login', {
      method: 'POST',
      body: JSON.stringify(data),
    })

    if (!response.success) {
      setError('root.server', { message: 'неверный логин или пароль' })

      return
    }

    setUser(response.data.name)

    router.push('/')
  }

  return {
    onSubmit,
  }
}

export default useSignIn
