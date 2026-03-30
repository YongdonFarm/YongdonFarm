import { API_BASE_URL } from '@/api/config.ts'
import { apiFetch } from '@/api/client.ts'
import type { ApiEmptyResponse } from '@/api/types.ts'

export type UserRole = 'ROLE_CHILD' | 'ROLE_PARENT'
export type AppRole = UserRole | 'ROLE_GUEST' | null

export const getAuthServerBaseUrl = () => API_BASE_URL

export const getKakaoAuthorizationUrl = () =>
  `${getAuthServerBaseUrl()}/oauth2/authorization/kakao`

export const submitUserPin = async (pin: string) => {
  const response = await apiFetch('/users/pin', {
    method: 'POST',
    body: { pin },
  })

  return response
}

export const checkUserPin = async (pin: string): Promise<ApiEmptyResponse> => {
  const response = await apiFetch('/users/pin/check', {
    method: 'POST',
    body: { pin },
  })

  return response.json() as Promise<ApiEmptyResponse>
}

export const submitUserRole = async (role: UserRole): Promise<ApiEmptyResponse> => {
  const response = await apiFetch('/users/role', {
    method: 'POST',
    body: { role },
  })

  return response.json() as Promise<ApiEmptyResponse>
}

export const submitParentEmail = async (email: string): Promise<ApiEmptyResponse> => {
  const response = await apiFetch('/users/parent-email', {
    method: 'POST',
    body: { email },
  })

  return response.json() as Promise<ApiEmptyResponse>
}
