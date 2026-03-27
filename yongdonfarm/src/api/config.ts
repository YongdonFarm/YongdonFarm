const trimTrailingSlash = (value: string) => value.replace(/\/+$/, '')

const apiBaseUrl = import.meta.env.VITE_API_BASE_URL

if (!apiBaseUrl) {
  throw new Error('VITE_API_BASE_URL is not defined')
}

export const API_BASE_URL = trimTrailingSlash(apiBaseUrl)
