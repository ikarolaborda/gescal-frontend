/**
 * API Plugin
 *
 * Initializes the API client and sets up interceptors globally
 */

import { createApiClient } from '~/utils/api/client'
import { setupInterceptors } from '~/utils/api/interceptors'

export default defineNuxtPlugin(() => {
  const config = useRuntimeConfig()

  // Create API client with runtime config
  const apiClient = createApiClient({
    baseURL: config.public.apiBase,
    timeout: 30000,
    headers: {},
    withCredentials: true,
  })

  // Setup interceptors for the API client
  setupInterceptors(apiClient)

  // Make API client available globally
  return {
    provide: {
      api: apiClient,
    },
  }
})

/**
 * Augment Nuxt types to include $api
 */
declare module '#app' {
  interface NuxtApp {
    $api: typeof apiClient
  }
}

declare module 'vue' {
  interface ComponentCustomProperties {
    $api: typeof apiClient
  }
}
