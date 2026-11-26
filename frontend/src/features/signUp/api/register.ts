import api from '@/shared/api/api'

const register = async (data: any, key: string) => {
  return await api('auth/register', {
    method: 'POST',
    headers: {
      'idempotency-key': key,
    },
    body: JSON.stringify(data),
  })
}

export default register
