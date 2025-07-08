import axios from 'axios'
import { useAuth } from '../store/useAuth'

const api = axios.create({
  baseURL: 'https://global-crop.a-bro.uz/api/v1',
})

// Add interceptor
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config

    // If 401 and not already retried
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true

      const success = await useAuth.getState().refreshToken()

      if (success) {
        const token = useAuth.getState().access_token
        if (token) {
          originalRequest.headers['Authorization'] = `Bearer ${token}`
          return api(originalRequest)
        }
      }
    }

    return Promise.reject(error)
  }
)

// Add access token to requests
api.interceptors.request.use((config) => {
  const token = useAuth.getState().access_token
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

export default api
