import api from '@/shared/api/api'

const login = async (data: any) => {
  return await api('auth/login', {
    method: 'POST',
    body: JSON.stringify(data),
  })
}

export default login
