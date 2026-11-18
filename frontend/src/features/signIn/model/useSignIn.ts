import { useRouter, useSearchParams } from 'next/navigation'
import { useTranslations } from 'next-intl'
import type { UseFormSetError } from 'react-hook-form'

import { useUser } from '@/app/_providers/UserProvider'

import login from '../api/login'

import type { SignIn } from './SignInSchema'

const useSignIn = (setError: UseFormSetError<SignIn>) => {
  const t = useTranslations('common')
  const searchParams = useSearchParams()
  const router = useRouter()

  const { setUser } = useUser()

  const redirectTo = searchParams?.get('redirectTo') || '/'

  const onSubmit = async (data: SignIn) => {
    const response = await login(data)

    if (!response.success) {
      setError('root.server', { message: t('invalidLoginOrPassword') })

      return
    }

    setUser(response.data.name)

    router.push(redirectTo)
  }

  return {
    onSubmit,
  }
}

export default useSignIn
