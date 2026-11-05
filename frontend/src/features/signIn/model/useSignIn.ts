import api from '@/shared/api/api'

import type { SignIn } from './SignInSchema'

const useSignIn = () => {
  const onSubmit = async (data: SignIn) => {
    api('auth/login', {
      method: 'POST',
      body: JSON.stringify(data),
    })
  }

  return {
    onSubmit,
  }
}

export default useSignIn
