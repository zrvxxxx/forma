import { useRouter, useSearchParams } from 'next/navigation'
import { useTranslations } from 'next-intl'
import type { UseFormSetError } from 'react-hook-form'

import { useUser } from '@/app/_providers/UserProvider'

import register from '../api/register'

import type { SignUp } from './SignUpSchema'

const useSignUp = (setError: UseFormSetError<SignUp>) => {
  const t = useTranslations('common')
  const searchParams = useSearchParams()
  const router = useRouter()

  const { setUser } = useUser()

  const redirectTo = searchParams?.get('redirectTo') || '/'

  const onSubmit = async (data: SignUp) => {
    const response = await register(data)

    if (!response.success) {
      setError('name', { message: t('userAlreadyExists') })

      return
    }

    setUser(response.data.name)

    router.push(redirectTo)
  }

  return {
    onSubmit,
  }
}

export default useSignUp
