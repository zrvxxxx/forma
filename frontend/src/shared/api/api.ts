interface CustomRequestInit extends Omit<RequestInit, 'body'> {
  body?: any
}

let csrfToken = ''

export function syncCsrfToken(token: string | null) {
  csrfToken = token ?? ''
}

type QueryValue = string | number | boolean | null | undefined
type QueryParams = string | Record<string, QueryValue | QueryValue[]>

const buildQueryString = (query?: QueryParams): string => {
  if (!query) {return ''}
  if (typeof query === 'string') {return query.replace(/^\?/, '')}

  const params = new URLSearchParams()

  Object.entries(query).forEach(([key, value]) => {
    if (value === undefined || value === null || value === '') {return}

    if (Array.isArray(value)) {
      value.forEach((item) => {
        if (item !== undefined && item !== null && item !== '') {
          params.append(key, String(item))
        }
      })
    } else {
      params.append(key, String(value))
    }
  })

  return params.toString()
}

const api = async (
  path: string,
  options?: RequestInit,
  query?: QueryParams,
  timeout = 10000
) => {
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
  }

  if (isMutating) {
    headers.set('x-csrf-token', csrfToken)
  }

  if (options?.body !== undefined) {
    config.body = options.body
  }

  const queryString = buildQueryString(query)
  const url = `/api/v1/${path}${queryString ? `?${queryString}` : ''}`

  try {
    const res = await fetch(url, config)
    const contentType = res.headers.get('content-type') || ''

    if (!contentType.includes('application/json')) {
      return {
        success: false,
        message: 'Сервер временно недоступен. Попробуйте позже.',
        code: 'SERVER_ERROR',
        status: res?.status,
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
