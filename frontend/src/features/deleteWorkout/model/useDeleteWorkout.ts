import { useMutation } from "@tanstack/react-query"

import { ApiError } from "@/shared/lib/ApiError"

import deleteWorkout from "../api/deleteWorkout"

const useDeleteWorkout = (id: string) => {
  const mutation = useMutation({
    mutationFn: async () => {
      const res = await deleteWorkout(id)
      if (!res.success) {
        throw new ApiError(res.message, res.code, res.status)
      }
    }
  })

  const onClick = async () => {
    await mutation.mutateAsync()
  }

  return {
    onClick
  }
}

export default useDeleteWorkout
