'use server'

import api from "@/shared/api/api"

import type { SignIn } from "./SignInSchema"

const onSubmit = async (data: SignIn) => {
  api('auth/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json;charset=utf-8'
      },
      body: JSON.stringify(data)
  })
}

export default onSubmit
