import { useMutation } from '@tanstack/react-query'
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

  const mutation = useMutation({
    mutationFn: async (data: SignIn) => {
      return await login(data)
    },
    onSuccess: (data) => {
      setUser(data.name)

      router.push(redirectTo)
    },
    onError: () => {
      setError('root.server', { message: t('serverError') })
    }
  })

  const onSubmit = async (data: SignIn) => {
    mutation.mutateAsync(data)
  }

  return {
    onSubmit,
  }
}

export default useSignIn
