interface CustomRequestInit extends Omit<RequestInit, 'body'> {
  body?: any
}

const api = async (path: string, options?: RequestInit) => {
  const config: CustomRequestInit = {
    method: options?.method ?? 'GET',
    headers: {
      'Content-Type': 'application/json;charset=utf-8',
      ...options?.headers,
    },
  }

  if (options?.body !== undefined) {
    config.body = options.body
  }

  try {
    const response = await fetch(`/api/v1/${path}`, config)
    if (!response.ok) {
      throw new Error()
    }

    return await response.json()
  } catch {
    return {
      success: false,
    }
  }
}

export default api
