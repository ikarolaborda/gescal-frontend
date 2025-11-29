/**
 * Guest Middleware
 *
 * Redirects authenticated users away from guest-only pages (login, register)
 * Usage: Add to page with definePageMeta({ middleware: 'guest' })
 */

export default defineNuxtRouteMiddleware(() => {
  const authStore = useAuthStore()

  // Skip middleware on server during SSR
  if (import.meta.server) {
    return
  }

  // Redirect authenticated users to dashboard
  if (authStore.isAuthenticated) {
    return navigateTo('/dashboard')
  }
})
