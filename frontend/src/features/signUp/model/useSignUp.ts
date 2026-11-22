import { useMutation } from '@tanstack/react-query'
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

  const mutation = useMutation({
    mutationFn: async (data: SignUp) => {
      return await register(data)
    },
    onSuccess: (data) => {
      setUser(data.name)

      router.push(redirectTo)
    },
    onError: () => {
      setError('name', { message: t('userAlreadyExists') })
    }
  })

  const onSubmit = async (data: SignUp) => {
    return await mutation.mutateAsync(data)
  }

  return {
    onSubmit,
  }
}

export default useSignUp
