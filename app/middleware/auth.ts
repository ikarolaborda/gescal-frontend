/**
 * Authentication Middleware
 *
 * Protects routes that require authentication
 * Usage: Add to page with definePageMeta({ middleware: 'auth' })
 */

export default defineNuxtRouteMiddleware((to) => {
  const authStore = useAuthStore()

  // Skip middleware on server during SSR
  if (import.meta.server) {
    return
  }

  // Check if user is authenticated
  if (!authStore.isAuthenticated) {
    // Store the intended destination
    const redirect = to.fullPath !== '/' ? to.fullPath : undefined

    // Show notification
    const { showNotification } = useNotification()
    showNotification({
      type: 'warning',
      title: 'Autenticação Necessária',
      message: 'Por favor, faça login para acessar esta página.',
    })

    // Redirect to login page
    return navigateTo({
      path: '/auth/login',
      query: redirect ? { redirect } : undefined,
    })
  }

  // Check if token needs refresh
  if (authStore.shouldRefreshToken()) {
    authStore.refreshToken().catch((error) => {
      console.error('[Middleware] Token refresh failed:', error)
    })
  }
})
