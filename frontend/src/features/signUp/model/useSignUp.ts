import { useMutation } from '@tanstack/react-query'
import { useRouter, useSearchParams } from 'next/navigation'
import { useTranslations } from 'next-intl'
import type { UseFormSetError } from 'react-hook-form'

import { useUser } from '@/app/_providers/UserProvider'
import { ApiError } from '@/shared/lib/ApiError'
import useIdempotentKey from '@/shared/model/useIdempotentKey'

import register from '../api/register'

import type { SignUp } from './SignUpSchema'

const useSignUp = (setError: UseFormSetError<SignUp>) => {
  const t = useTranslations('common')
  const searchParams = useSearchParams()
  const router = useRouter()

  const { setUser } = useUser()
  const key = useIdempotentKey()

  const redirectTo = searchParams?.get('redirectTo') || '/'

  const mutation = useMutation({
    mutationFn: async (data: SignUp) => {
      const res = await register(data, key)
      if (!res.success) {
        throw new ApiError(res.message, res.code, res.status)
      }

      return res.data
    },
    onSuccess: (data) => {
      setUser({ user: data?.user?.name, csrfToken: data.csrfToken })

      router.push(redirectTo)
    },
    onError: (err: ApiError) => {
      const message = (() => {
        if (err.code && t.has(err.code)) {
          return t(err.code);
        }
        return t('SERVER_ERROR');
      })()
      setError('root.server', { message })
    }
  })

  const onSubmit = async (data: SignUp) => {
    await mutation.mutateAsync(data)
  }

  return {
    onSubmit,
  }
}

export default useSignUp
