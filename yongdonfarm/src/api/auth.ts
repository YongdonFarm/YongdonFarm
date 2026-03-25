import { API_BASE_URL } from '@/api/config'
import { apiFetch } from '@/api/client'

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
