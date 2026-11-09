import api from '@/shared/api/api'

const register = async (data: any) => {
  return await api('auth/register', {
    method: 'POST',
    body: JSON.stringify(data),
  })
}

export default register
