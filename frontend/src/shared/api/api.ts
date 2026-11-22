interface CustomRequestInit extends Omit<RequestInit, 'body'> {
  body?: any
}

const api = async (path: string, options?: RequestInit, timeout = 10000) => {
  const config: CustomRequestInit = {
    method: options?.method ?? 'GET',
    headers: {
      'Content-Type': 'application/json;charset=utf-8',
      ...options?.headers,
    },
    signal: AbortSignal.timeout(timeout)
  }

  if (options?.body !== undefined) {
    config.body = options.body
  }

  try {
    const res = await fetch(`/api/v1/${path}`, config)
    const contentType = res.headers.get('content-type') || ''

    if (!contentType.includes('application/json')) {
      return {
        success: false,
        message: 'Сервер временно недоступен. Попробуйте позже.',
        code: 'SERVER_ERROR',
        status: res.status
      }
    }

    const data = await res.json()
    if (!data.success) {
      return {
        success: false,
        message: data?.message,
        code: data?.code,
        status: data?.status
      }
    }

    return data
  } catch(err: any) {
    return {
      success: false,
      message: err?.name === 'AbortError' 
        ? 'Запрос отменён' 
        : 'Нет соединения с сервером',
      code: err?.name === 'AbortError' ? 'ABORT_ERROR' : 'NETWORK_ERROR',
      status: 0,
    }
  }
}

export default api
