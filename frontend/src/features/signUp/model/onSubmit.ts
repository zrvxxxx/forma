'use server'

import api from "@/shared/api/api"

import type { SignUp } from "./SignUpSchema"

const onSubmit = async (data: SignUp) => {
  api('auth/register', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json;charset=utf-8'
      },
      body: JSON.stringify(data)
  })
}

export default onSubmit
