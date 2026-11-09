import { useRouter } from 'next/navigation'
import type { UseFormSetError } from 'react-hook-form'

import { useUser } from '@/app/_providers/UserProvider'

import register from '../api/register'

import type { SignUp } from './SignUpSchema'

const useSignUp = (setError: UseFormSetError<SignUp>) => {
  const router = useRouter()

  const { setUser } = useUser()

  const onSubmit = async (data: SignUp) => {
    const response = await register(data)

    if (!response.success) {
      setError('name', { message: 'пользователь с таким именем уже существует' })

      return
    }

    setUser(response.data.name)

    router.push('/')
  }

  return {
    onSubmit,
  }
}

export default useSignUp
