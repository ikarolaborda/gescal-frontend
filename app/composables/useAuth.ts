/**
 * Authentication Composable
 *
 * Composable for accessing and managing authentication state
 */

import type { ComputedRef } from 'vue'
import type { User, Organization } from '~/types/entities'
import type { UserRole } from '~/types/enums'
import type { LoginRequest, RegisterRequest } from '~/types/api'

export interface UseAuthReturn {
  // State
  user: ComputedRef<User | null>
  organization: ComputedRef<Organization | null>
  token: ComputedRef<string | null>
  isAuthenticated: ComputedRef<boolean>
  isLoading: ComputedRef<boolean>
  error: ComputedRef<string | null>

  // Getters
  userRole: ComputedRef<UserRole | null>

  // Actions
  login: (credentials: LoginRequest) => Promise<void>
  register: (data: RegisterRequest) => Promise<void>
  logout: () => Promise<void>
  refreshToken: () => Promise<void>
  fetchUser: () => Promise<void>
  fetchOrganization: () => Promise<void>

  // Utility functions
  hasRole: (role: UserRole) => boolean
  hasAnyRole: (roles: UserRole[]) => boolean
  can: (permission: string) => boolean
  canAny: (permissions: string[]) => boolean
}

/**
 * Use authentication
 */
export function useAuth(): UseAuthReturn {
  const authStore = useAuthStore()

  return {
    // State
    user: computed(() => authStore.user),
    organization: computed(() => authStore.organization),
    token: computed(() => authStore.token),
    isAuthenticated: computed(() => authStore.isAuthenticated),
    isLoading: computed(() => authStore.isLoading),
    error: computed(() => authStore.error),

    // Getters
    userRole: computed(() => authStore.userRole as UserRole | null),

    // Actions
    login: (credentials: LoginRequest) => authStore.login(credentials),
    register: (data: RegisterRequest) => authStore.register(data),
    logout: () => authStore.logout(),
    refreshToken: () => authStore.refreshToken(),
    fetchUser: () => authStore.fetchUser(),
    fetchOrganization: () => authStore.fetchOrganization(),

    // Utility functions
    hasRole: (role: UserRole) => authStore.hasRole(role),
    hasAnyRole: (roles: UserRole[]) => authStore.hasAnyRole(roles),

    /**
     * Check if user has specific permission
     * TODO: Implement actual permission checking when backend supports it
     */
    can: (permission: string) => {
      // For now, check role-based permissions
      const user = authStore.user
      if (!user) return false

      // Example: super_admin has all permissions
      if (user.role === 'super_admin') return true

      // TODO: Implement actual permission checking
      return false
    },

    /**
     * Check if user has any of the specified permissions
     */
    canAny: (permissions: string[]) => {
      return permissions.some((permission) => {
        // Reuse can() logic
        const user = authStore.user
        if (!user) return false
        if (user.role === 'super_admin') return true
        return false
      })
    },
  }
}

/**
 * Check if current user is authenticated (for use in middleware)
 */
export function isAuthenticated(): boolean {
  const authStore = useAuthStore()
  return authStore.isAuthenticated
}

/**
 * Require authentication (throws error if not authenticated)
 */
export function requireAuth(): void {
  if (!isAuthenticated()) {
    throw createError({
      statusCode: 401,
      statusMessage: 'Unauthorized',
      message: 'Você precisa estar autenticado para acessar esta página.',
    })
  }
}

/**
 * Check if user has specific role (for use in middleware)
 */
export function hasRole(role: UserRole): boolean {
  const authStore = useAuthStore()
  return authStore.hasRole(role)
}

/**
 * Check if user has any of the specified roles (for use in middleware)
 */
export function hasAnyRole(roles: UserRole[]): boolean {
  const authStore = useAuthStore()
  return authStore.hasAnyRole(roles)
}

/**
 * Require specific role (throws error if user doesn't have role)
 */
export function requireRole(role: UserRole): void {
  requireAuth()

  if (!hasRole(role)) {
    throw createError({
      statusCode: 403,
      statusMessage: 'Forbidden',
      message: 'Você não tem permissão para acessar esta página.',
    })
  }
}

/**
 * Require any of the specified roles (throws error if user doesn't have any)
 */
export function requireAnyRole(roles: UserRole[]): void {
  requireAuth()

  if (!hasAnyRole(roles)) {
    throw createError({
      statusCode: 403,
      statusMessage: 'Forbidden',
      message: 'Você não tem permissão para acessar esta página.',
    })
  }
}
