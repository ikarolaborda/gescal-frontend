/**
 * Authentication Plugin
 *
 * Restores authentication state on app initialization
 */

export default defineNuxtPlugin(async () => {
  const authStore = useAuthStore()

  // Only restore auth on client side
  if (import.meta.client) {
    // Restore authentication from storage
    await authStore.restoreAuth()
  }
})
