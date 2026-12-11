import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useRouter } from 'next/navigation'
import { useLocale, useTranslations } from 'next-intl'

import { ApiError } from '@/shared/lib/ApiError'

import deleteWorkout from '../api/deleteWorkout'

const useDeleteWorkout = (id: string) => {
  const t = useTranslations('common')
  const locale = useLocale()
  const router = useRouter()
  const queryClient = useQueryClient()

  const mutation = useMutation({
    mutationFn: async () => {
      const res = await deleteWorkout(id)
      if (!res.success) {
        throw new ApiError(res.message, res.code, res.status)
      }
    },
    onSuccess: () => {
      router.push('/workouts')
      queryClient.invalidateQueries({ queryKey: ['workouts', 'me', locale] })
    },
    onError: (err: ApiError) => {
      if (err.code && t.has(err.code)) {
        return t(err.code)
      }
      return t('SERVER_ERROR')
    },
  })

  const onClick = async () => {
    await mutation.mutateAsync()
  }

  return {
    onClick,
  }
}

export default useDeleteWorkout
