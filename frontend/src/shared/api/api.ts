import env from "../config/env"

const api = async (path: string, options?: RequestInit ) => {
  return await fetch(`${env.API_URL}/${path}`, options)
}

export default api
