import { API_BASE_URL } from '@/api/config'

const createRequestUrl = (path: string) => {
  const normalizedPath = path.startsWith('/') ? path : `/${path}`
  return `${API_BASE_URL}${normalizedPath}`
}

const createTimeoutSignal = (timeoutMs: number) => {
  const controller = new AbortController()
  const timeoutId = window.setTimeout(() => controller.abort(), timeoutMs)

  return {
    signal: controller.signal,
    clear: () => window.clearTimeout(timeoutId),
  }
}

export class ApiError extends Error {
  status: number
  response: Response

  constructor(message: string, status: number, response: Response) {
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.response = response
  }
}

export interface ApiRequestOptions extends Omit<RequestInit, 'body'> {
  body?: BodyInit | Record<string, unknown> | null
  timeoutMs?: number
}

export const apiFetch = async (path: string, options: ApiRequestOptions = {}) => {
  const { body, headers, timeoutMs, ...restOptions } = options
  const timeout = typeof timeoutMs === 'number' ? createTimeoutSignal(timeoutMs) : null
  const isJsonBody =
    body !== null &&
    body !== undefined &&
    !(body instanceof FormData) &&
    !(body instanceof URLSearchParams) &&
    !(body instanceof Blob) &&
    typeof body !== 'string'

  try {
    const response = await fetch(createRequestUrl(path), {
      credentials: 'include',
      ...restOptions,
      headers: {
        ...(isJsonBody ? { 'Content-Type': 'application/json' } : {}),
        ...headers,
      },
      body: isJsonBody ? JSON.stringify(body) : body,
      signal: timeout?.signal,
    })

    if (!response.ok) {
      throw new ApiError(`API request failed with status ${response.status}`, response.status, response)
    }

    return response
  } catch (error) {
    if (error instanceof DOMException && error.name === 'AbortError') {
      throw new Error(
        typeof timeoutMs === 'number'
          ? `API request timed out after ${timeoutMs}ms`
          : 'API request was aborted',
      )
    }

    throw error
  } finally {
    timeout?.clear()
  }
}

export const apiFetchJson = async <T>(path: string, options?: ApiRequestOptions): Promise<T> => {
  const response = await apiFetch(path, options)
  return response.json() as Promise<T>
}
