const api = async (path: string, options?: RequestInit ) => {
  return await fetch(`api/v1/${path}`, options)
}

export default api
