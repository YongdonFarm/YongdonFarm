import { API_BASE_URL } from '@/api/config.ts'

const REISSUE_PATH = '/users/reissue'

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

let reissuePromise: Promise<void> | null = null

const getRequestBody = (body: ApiRequestOptions['body']) => {
  const isJsonBody =
    body !== null &&
    body !== undefined &&
    !(body instanceof FormData) &&
    !(body instanceof URLSearchParams) &&
    !(body instanceof Blob) &&
    typeof body !== 'string'

  return {
    body: isJsonBody ? JSON.stringify(body) : body,
    isJsonBody,
  }
}

const requestTokenReissue = async () => {
  if (!reissuePromise) {
    reissuePromise = fetch(createRequestUrl(REISSUE_PATH), {
      method: 'POST',
      credentials: 'include',
    })
      .then((response) => {
        if (!response.ok) {
          throw new ApiError(
            `Token reissue failed with status ${response.status}`,
            response.status,
            response,
          )
        }
      })
      .finally(() => {
        reissuePromise = null
      })
  }

  return reissuePromise
}

const executeRequest = async (path: string, options: ApiRequestOptions = {}) => {
  const { body, headers, timeoutMs, ...restOptions } = options
  const timeout = typeof timeoutMs === 'number' ? createTimeoutSignal(timeoutMs) : null
  const requestBody = getRequestBody(body)

  try {
    return await fetch(createRequestUrl(path), {
      credentials: 'include',
      ...restOptions,
      headers: {
        ...(requestBody.isJsonBody ? { 'Content-Type': 'application/json' } : {}),
        ...headers,
      },
      body: requestBody.body,
      signal: timeout?.signal,
    })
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

export const apiFetch = async (
  path: string,
  options: ApiRequestOptions = {},
  hasRetried = false,
): Promise<Response> => {
  const response = await executeRequest(path, options)

  if (response.ok) {
    return response
  }

  if (response.status === 401 && path !== REISSUE_PATH && !hasRetried) {
    await requestTokenReissue()
    return apiFetch(path, options, true)
  }

  throw new ApiError(`API request failed with status ${response.status}`, response.status, response)
}

export const apiFetchJson = async <T>(path: string, options?: ApiRequestOptions): Promise<T> => {
  const response = await apiFetch(path, options)
  return response.json() as Promise<T>
}
