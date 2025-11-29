/**
 * Role-Based Access Control Middleware
 *
 * Protects routes based on user roles
 * Usage: Add to page with definePageMeta({ middleware: 'role', roles: ['admin', 'super_admin'] })
 */

import type { UserRole } from '~/types/enums'

export default defineNuxtRouteMiddleware((to) => {
  const authStore = useAuthStore()

  // Skip middleware on server during SSR
  if (import.meta.server) {
    return
  }

  // Check if user is authenticated first
  if (!authStore.isAuthenticated) {
    const redirect = to.fullPath !== '/' ? to.fullPath : undefined

    return navigateTo({
      path: '/auth/login',
      query: redirect ? { redirect } : undefined,
    })
  }

  // Get required roles from route meta
  const requiredRoles = (to.meta.roles as UserRole[]) || []

  // If no roles specified, allow access
  if (requiredRoles.length === 0) {
    return
  }

  // Check if user has any of the required roles
  const hasRequiredRole = authStore.hasAnyRole(requiredRoles)

  if (!hasRequiredRole) {
    // Show notification
    const { showNotification } = useNotification()
    showNotification({
      type: 'error',
      title: 'Acesso Negado',
      message: 'Você não tem permissão para acessar esta página.',
    })

    // Redirect to dashboard or home
    return navigateTo('/dashboard')
  }
})

/**
 * Extend route meta to include roles
 */
declare module 'vue-router' {
  interface RouteMeta {
    roles?: UserRole[]
  }
}
