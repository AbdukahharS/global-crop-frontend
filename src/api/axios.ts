import axios from 'axios'
// import i18n from 'i18next'
import { useAuth } from '../store/useAuth'

export const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL ?? 'https://global-crop.abdukahhar.uz/api/v1'

const api = axios.create({
  baseURL: API_BASE_URL,
})

// Attach token and language header to each request
api.interceptors.request.use((config) => {
  const token = useAuth.getState().access_token
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  
  // Add Accept-Language header based on current i18n language
  // const currentLanguage = i18n.language || localStorage.getItem('lang') || 'uz'
  const currentLanguage = 'uz'
  config.headers['Accept-Language'] = currentLanguage
  
  return config
})

// Handle 401 responses
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config
    const auth = useAuth.getState()

    // === If the failed request IS the refresh token request ===
    if (
      error.response?.status === 401 &&
      originalRequest?.url?.includes('/token/refresh')
    ) {
      // Prevent infinite loop
      console.warn('Refresh token is invalid or expired. Logging out.')
      auth.logout()
      return Promise.reject(error)
    }

    // === Handle normal token refresh ===
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true

      const success = await auth.refreshToken()

      if (success) {
        const token = auth.access_token
        if (token) {
          originalRequest.headers['Authorization'] = `Bearer ${token}`
          return api(originalRequest)
        }
      } else {
        // Failed to refresh → logout
        auth.logout()
      }
    }

    return Promise.reject(error)
  }
)

export const getFarmerStatistics = async (cadOrTax: string) => {
  const response = await api.get(`/farmer-statistics/?cad_or_tax=${cadOrTax}`)
  return response.data
}

export default api
