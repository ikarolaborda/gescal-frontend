/**
 * Authentication Store
 *
 * Pinia store for managing authentication state and operations
 */

import { defineStore } from 'pinia'
import type { User, Organization } from '~/types/entities'
import type { AuthState } from '~/types/global'
import type {
  LoginRequest,
  LoginResponse,
  RegisterRequest,
  RegisterResponse,
  RefreshTokenResponse,
} from '~/types/api'
export const useAuthStore = defineStore('auth', {
  state: (): AuthState => ({
    user: null,
    organization: null,
    token: null,
    isAuthenticated: false,
    isLoading: false,
    error: null,
  }),

  getters: {
    /**
     * Check if user is authenticated
     */
    isLoggedIn: (state): boolean => state.isAuthenticated && !!state.token,

    /**
     * Get current user
     */
    currentUser: (state): User | null => state.user,

    /**
     * Get current organization
     */
    currentOrganization: (state): Organization | null => state.organization,

    /**
     * Get user role
     */
    userRole: (state): string | null => state.user?.role || null,

    /**
     * Check if user has specific role
     */
    hasRole: (state) => (role: string): boolean => state.user?.role === role,

    /**
     * Check if user has any of the specified roles
     */
    hasAnyRole: (state) => (roles: string[]): boolean => {
      return !!state.user?.role && roles.includes(state.user.role)
    },

    /**
     * Get auth token
     */
    authToken: (state): string | null => state.token,
  },

  actions: {
    /**
     * Login user
     */
    async login(credentials: LoginRequest): Promise<void> {
      this.isLoading = true
      this.error = null

      try {
        const { $api } = useNuxtApp()
        const response = await $api.post<LoginResponse>('/auth/login', credentials)

        const { user, token, expires_in } = response.data

        // Store auth data
        this.user = user.attributes as unknown as User
        this.token = token
        this.isAuthenticated = true

        // Set token in API client
        if ($api?.defaults) {
          $api.defaults.headers.common['Authorization'] = `Bearer ${token}`
        }

        // Store token in localStorage for persistence
        if (import.meta.client) {
          localStorage.setItem('auth_token', token)
          localStorage.setItem('auth_user', JSON.stringify(this.user))

          // Store token expiry time
          const expiresAt = Date.now() + expires_in * 1000
          localStorage.setItem('auth_expires_at', String(expiresAt))
        }

        // Fetch organization details if user has organization_id
        if (this.user.organization_id) {
          await this.fetchOrganization()
        }
      } catch (error) {
        this.error = 'Falha ao fazer login. Verifique suas credenciais.'
        console.error('[Auth] Login error:', error)
        throw error
      } finally {
        this.isLoading = false
      }
    },

    /**
     * Register new user
     */
    async register(data: RegisterRequest): Promise<void> {
      this.isLoading = true
      this.error = null

      try {
        const { $api } = useNuxtApp()
        const response = await $api.post<RegisterResponse>('/auth/register', data)

        const { user, token } = response.data

        // Store auth data
        this.user = user.attributes as unknown as User
        this.token = token
        this.isAuthenticated = true

        // Set token in API client
        if ($api?.defaults) {
          $api.defaults.headers.common['Authorization'] = `Bearer ${token}`
        }

        // Store token in localStorage for persistence
        if (import.meta.client) {
          localStorage.setItem('auth_token', token)
          localStorage.setItem('auth_user', JSON.stringify(this.user))
        }

        // Fetch organization details if user has organization_id
        if (this.user.organization_id) {
          await this.fetchOrganization()
        }
      } catch (error) {
        this.error = 'Falha ao registrar. Tente novamente.'
        console.error('[Auth] Register error:', error)
        throw error
      } finally {
        this.isLoading = false
      }
    },

    /**
     * Logout user
     */
    async logout(): Promise<void> {
      try {
        const { $api } = useNuxtApp()

        // Call logout endpoint if authenticated
        if (this.isAuthenticated) {
          await $api.post('/auth/logout').catch((error) => {
            console.warn('[Auth] Logout API call failed:', error)
          })
        }
      } finally {
        // Clear state regardless of API call result
        this.clearAuth()
      }
    },

    /**
     * Refresh authentication token
     */
    async refreshToken(): Promise<void> {
      if (!this.token) {
        throw new Error('No token to refresh')
      }

      try {
        const { $api } = useNuxtApp()
        const response = await $api.post<RefreshTokenResponse>('/auth/refresh')

        const { token, expires_in } = response.data

        // Update token
        this.token = token
        if ($api?.defaults) {
          $api.defaults.headers.common['Authorization'] = `Bearer ${token}`
        }

        // Update token in localStorage
        if (import.meta.client) {
          localStorage.setItem('auth_token', token)

          // Update token expiry time
          const expiresAt = Date.now() + expires_in * 1000
          localStorage.setItem('auth_expires_at', String(expiresAt))
        }
      } catch (error) {
        console.error('[Auth] Token refresh failed:', error)
        // Clear auth on refresh failure
        this.clearAuth()
        throw error
      }
    },

    /**
     * Fetch current user details
     */
    async fetchUser(): Promise<void> {
      if (!this.token) {
        return
      }

      try {
        const { $api } = useNuxtApp()
        const response = await $api.get<{ data: User }>('/auth/me')

        this.user = response.data.data
        this.isAuthenticated = true

        // Update user in localStorage
        if (import.meta.client) {
          localStorage.setItem('auth_user', JSON.stringify(this.user))
        }
      } catch (error) {
        console.error('[Auth] Fetch user failed:', error)
        this.clearAuth()
        throw error
      }
    },

    /**
     * Fetch organization details
     */
    async fetchOrganization(): Promise<void> {
      if (!this.user?.organization_id) {
        return
      }

      try {
        const { $api } = useNuxtApp()
        const response = await $api.get<{ data: Organization }>(
          `/organizations/${this.user.organization_id}`
        )

        this.organization = response.data.data

        // Store organization in localStorage
        if (import.meta.client) {
          localStorage.setItem('auth_organization', JSON.stringify(this.organization))
        }
      } catch (error) {
        console.error('[Auth] Fetch organization failed:', error)
        // Don't throw - organization is not critical
      }
    },

    /**
     * Restore authentication from storage
     */
    async restoreAuth(): Promise<void> {
      if (!import.meta.client) {
        return
      }

      const token = localStorage.getItem('auth_token')
      const userJson = localStorage.getItem('auth_user')
      const organizationJson = localStorage.getItem('auth_organization')
      const expiresAt = localStorage.getItem('auth_expires_at')

      // Check if token exists and is not expired
      if (token && expiresAt) {
        const now = Date.now()
        const expiry = parseInt(expiresAt, 10)

        if (now < expiry) {
          // Token is still valid
          this.token = token

          // Set token in API client (safely handle SSR)
          try {
            const { $api } = useNuxtApp()
            if ($api?.defaults) {
              $api.defaults.headers.common['Authorization'] = `Bearer ${token}`
            }
          } catch {
            // Nuxt app not ready yet, token will be set on next request
          }

          // Restore user
          if (userJson) {
            try {
              this.user = JSON.parse(userJson)
              this.isAuthenticated = true
            } catch (error) {
              console.error('[Auth] Failed to parse stored user:', error)
            }
          }

          // Restore organization
          if (organizationJson) {
            try {
              this.organization = JSON.parse(organizationJson)
            } catch (error) {
              console.error('[Auth] Failed to parse stored organization:', error)
            }
          }

          // Fetch fresh user data in background
          this.fetchUser().catch((error) => {
            console.error('[Auth] Background user fetch failed:', error)
          })

          return
        }
      }

      // Token expired or not found - clear storage
      this.clearAuth()
    },

    /**
     * Clear authentication state and storage
     */
    clearAuth(): void {
      this.user = null
      this.organization = null
      this.token = null
      this.isAuthenticated = false
      this.error = null

      // Clear token from API client (safely handle SSR)
      try {
        const { $api } = useNuxtApp()
        if ($api?.defaults?.headers?.common) {
          delete $api.defaults.headers.common['Authorization']
        }
      } catch {
        // Nuxt app not ready yet
      }

      // Clear localStorage
      if (import.meta.client) {
        localStorage.removeItem('auth_token')
        localStorage.removeItem('auth_user')
        localStorage.removeItem('auth_organization')
        localStorage.removeItem('auth_expires_at')
      }
    },

    /**
     * Update user profile
     */
    updateUser(user: Partial<User>): void {
      if (this.user) {
        this.user = { ...this.user, ...user }

        // Update in localStorage
        if (import.meta.client) {
          localStorage.setItem('auth_user', JSON.stringify(this.user))
        }
      }
    },

    /**
     * Update organization
     */
    updateOrganization(organization: Partial<Organization>): void {
      if (this.organization) {
        this.organization = { ...this.organization, ...organization }

        // Update in localStorage
        if (import.meta.client) {
          localStorage.setItem('auth_organization', JSON.stringify(this.organization))
        }
      }
    },

    /**
     * Check if token needs refresh (expires in less than 5 minutes)
     */
    shouldRefreshToken(): boolean {
      if (!import.meta.client) {
        return false
      }

      const expiresAt = localStorage.getItem('auth_expires_at')
      if (!expiresAt) {
        return false
      }

      const expiry = parseInt(expiresAt, 10)
      const now = Date.now()
      const fiveMinutes = 5 * 60 * 1000

      return expiry - now < fiveMinutes
    },
  },
})
