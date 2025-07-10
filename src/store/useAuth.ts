import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import api from '../api/axios'

interface Credentials {
  username: string
  password: string
}

interface AuthTokens {
  access: string
  refresh: string
}

interface AuthState {
  isAuthenticated: boolean
  access_token: string | null
  refresh_token: string | null
  login: (credentials: Credentials) => Promise<boolean>
  logout: () => void
  refreshToken: () => Promise<boolean>
}

export const useAuth = create<AuthState>()(
  persist(
    (set) => ({
      isAuthenticated: false,
      access_token: null,
      refresh_token: null,

      login: async (credentials: Credentials) => {
        try {
          const res = await api.post<AuthTokens>('/token/', credentials)

          if (res.status === 201 || res.status === 200) {
            const { access, refresh } = res.data

            set({
              access_token: access,
              refresh_token: refresh,
              isAuthenticated: true,
            })

            return true
          }

          return false
        } catch (error) {
          console.error('Login failed:', error)
          return false
        }
      },

      refreshToken: async () => {
        try {
          const { refresh_token } = useAuth.getState()

          if (!refresh_token) return false

          const res = await api.post<AuthTokens>('/token/refresh/', {
            refresh: refresh_token,
          })

          if (res.status === 200) {
            set({
              access_token: res.data.access,
              isAuthenticated: true,
            })
            return true
          } else {
            useAuth.getState().logout()
            return false
          }
        } catch (error) {
          console.error('Token refresh failed:', error)
          useAuth.getState().logout()
          return false
        }
      },

      logout: () => {
        set({
          isAuthenticated: false,
          access_token: null,
          refresh_token: null,
        })
      },
    }),
    {
      name: 'auth-storage',
      partialize: (state) => ({
        access_token: state.access_token,
        refresh_token: state.refresh_token,
        isAuthenticated: state.isAuthenticated,
      }),
    }
  )
)
