interface CustomRequestInit extends Omit<RequestInit, 'body'> {
  body?: any
}

let csrfToken = ''

export function syncCsrfToken(token: string | null) {
  csrfToken = token ?? ''
}

const api = async (path: string, options?: RequestInit, timeout = 10000) => {
  const method = (options?.method || 'GET').toUpperCase()
  const isMutating = ['POST', 'PUT', 'PATCH', 'DELETE'].includes(method)

  const headers = new Headers({
    'Content-Type': 'application/json;charset=utf-8',
    ...options?.headers,
  })

  const config: CustomRequestInit = {
    method: options?.method ?? 'GET',
    headers,
    signal: AbortSignal.timeout(timeout),
    credentials: 'include',
    cache: 'no-store'
  }

  if (isMutating) {
    headers.set('x-csrf-token', csrfToken)
  }

  if (options?.body !== undefined) {
    config.body = options.body
  }

  try {
    const res = await fetch(`/api/v1/${path}`, config)

    if (res.status === 204 || res.status === 205 || res.headers.get('content-length') === '0') {
      return {
        success: true,
        data: null,
        status: res.status,
      }
    }

    const contentType = res.headers.get('content-type') || ''
    if (!contentType.includes('application/json')) {
      return {
        success: false,
        message: 'Сервер временно недоступен. Попробуйте позже.',
        code: 'SERVER_ERROR',
        status: res.status,
      }
    }

    const data = await res.json()
    if (!data.success) {
      return {
        success: false,
        message: data?.message,
        code: data?.code,
        status: res?.status,
      }
    }

    return data
  } catch (err: any) {
    return {
      success: false,
      message: err?.name === 'AbortError' ? 'Запрос отменён' : 'Нет соединения с сервером',
      code: err?.name === 'AbortError' ? 'ABORT_ERROR' : 'NETWORK_ERROR',
      status: 0,
    }
  }
}

export default api
