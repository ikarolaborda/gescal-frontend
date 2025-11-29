/**
 * Permissions Composable
 *
 * Composable for checking user permissions and roles
 */

import type { UserRole } from '~/types/enums'
import type { PermissionCheck } from '~/types/global'

/**
 * Check permissions and roles
 */
export function usePermissions(): PermissionCheck {
  const authStore = useAuthStore()

  /**
   * Check if user has specific permission
   * TODO: Implement actual permission system when backend supports it
   */
  const can = (permission: string): boolean => {
    const user = authStore.user
    if (!user) return false

    // Super admin has all permissions
    if (user.role === 'super_admin') return true

    // TODO: Implement actual permission checking
    // For now, return false for non-super-admin users
    return false
  }

  /**
   * Check if user has any of the specified permissions
   */
  const canAny = (permissions: string[]): boolean => {
    return permissions.some((permission) => can(permission))
  }

  /**
   * Check if user has all of the specified permissions
   */
  const canAll = (permissions: string[]): boolean => {
    return permissions.every((permission) => can(permission))
  }

  /**
   * Check if user has specific role
   */
  const hasRole = (role: UserRole): boolean => {
    return authStore.hasRole(role)
  }

  /**
   * Check if user has any of the specified roles
   */
  const hasAnyRole = (roles: UserRole[]): boolean => {
    return authStore.hasAnyRole(roles)
  }

  return {
    can,
    canAny,
    canAll,
    hasRole,
    hasAnyRole,
  }
}
