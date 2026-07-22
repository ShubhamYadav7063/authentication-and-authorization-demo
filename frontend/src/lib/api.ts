import axios from 'axios'

export const api = axios.create({
  baseURL: '/api-server',
  headers: { 'Content-Type': 'application/json' },
})

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('auth_token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

export function getApiError(error: unknown) {
  if (axios.isAxiosError(error)) {
    return error.response?.data?.error ?? 'Unable to reach the server.'
  }
  return 'Something went wrong. Please try again.'
}
