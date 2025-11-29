/**
 * API Request/Response Interceptors
 *
 * Handles authentication, error handling, token refresh, and request/response transformation
 */

import type { AxiosInstance, AxiosError, InternalAxiosRequestConfig, AxiosResponse } from 'axios'
import type { ApiErrorResponse } from '~/types/api'

/**
 * Setup request interceptors
 */
export function setupRequestInterceptors(client: AxiosInstance): void {
  /**
   * Request interceptor for adding auth token and logging
   */
  client.interceptors.request.use(
    (config: InternalAxiosRequestConfig) => {
      // Get auth token from localStorage (avoid composable issues)
      if (import.meta.client) {
        const token = localStorage.getItem('auth_token')

        // Add auth token if available
        if (token && config.headers) {
          config.headers.Authorization = `Bearer ${token}`
        }
      }

      // Add request timestamp for logging
      ;(config as InternalAxiosRequestConfig & { metadata?: { startTime: number } }).metadata = {
        startTime: Date.now(),
      }

      // Log request in development
      if (import.meta.dev) {
        console.log(`[API Request] ${config.method?.toUpperCase()} ${config.url}`, {
          params: config.params,
          data: config.data,
        })
      }

      return config
    },
    (error: AxiosError) => {
      // Log request error
      console.error('[API Request Error]', error)
      return Promise.reject(error)
    }
  )
}

/**
 * Setup response interceptors
 */
export function setupResponseInterceptors(client: AxiosInstance): void {
  /**
   * Response interceptor for handling responses and errors
   */
  client.interceptors.response.use(
    (response: AxiosResponse) => {
      // Calculate request duration
      const config = response.config as InternalAxiosRequestConfig & {
        metadata?: { startTime: number }
      }
      const duration = config.metadata?.startTime
        ? Date.now() - config.metadata.startTime
        : 0

      // Log response in development
      if (import.meta.dev) {
        console.log(
          `[API Response] ${config.method?.toUpperCase()} ${config.url} (${duration}ms)`,
          {
            status: response.status,
            data: response.data,
          }
        )
      }

      // Return response data directly for convenience
      return response
    },
    async (error: AxiosError<ApiErrorResponse>) => {
      // Calculate request duration
      const config = error.config as
        | (InternalAxiosRequestConfig & { metadata?: { startTime: number } })
        | undefined
      const duration = config?.metadata?.startTime
        ? Date.now() - config.metadata.startTime
        : 0

      // Log error in development
      if (import.meta.dev) {
        console.error(
          `[API Error] ${config?.method?.toUpperCase()} ${config?.url} (${duration}ms)`,
          {
            status: error.response?.status,
            message: error.response?.data?.message || error.message,
            errors: error.response?.data?.errors,
          }
        )
      }

      // Handle specific error status codes
      if (error.response) {
        await handleErrorResponse(error)
      } else if (error.request) {
        // Request was made but no response received (network error)
        handleNetworkError()
      } else {
        // Something happened in setting up the request
        handleRequestError(error)
      }

      return Promise.reject(error)
    }
  )
}

/**
 * Handle API error responses based on status code
 */
async function handleErrorResponse(error: AxiosError<ApiErrorResponse>): Promise<void> {
  const status = error.response?.status

  // Only handle errors on the client side
  if (!import.meta.client) {
    return
  }

  switch (status) {
    case 401:
      // Unauthorized - clear auth and redirect to login
      await handleUnauthorized()
      break

    case 403:
      // Forbidden - log error (notifications handled by components)
      console.error('[API] Access Denied:', error.response?.data?.message)
      break

    case 404:
      // Not Found - log error
      console.error('[API] Not Found:', error.response?.data?.message)
      break

    case 422:
      // Validation Error - errors are handled by form components
      // Don't show notification here, let the form handle it
      break

    case 429:
      // Too Many Requests - log error
      console.warn('[API] Rate limit exceeded:', error.response?.data?.message)
      break

    case 500:
    case 502:
    case 503:
    case 504:
      // Server Error - log error
      console.error('[API] Server Error:', error.response?.data?.message)
      break

    default:
      // Generic error - log
      if (error.response?.data?.message) {
        console.error('[API] Error:', error.response.data.message)
      }
  }
}

/**
 * Handle 401 Unauthorized errors
 */
async function handleUnauthorized(): Promise<void> {
  if (!import.meta.client) {
    return
  }

  // Clear localStorage
  localStorage.removeItem('auth_token')
  localStorage.removeItem('auth_user')

  // Redirect to login page
  const currentPath = window.location.pathname
  const redirectQuery = currentPath !== '/' ? `?redirect=${encodeURIComponent(currentPath)}` : ''
  window.location.href = `/auth/login${redirectQuery}`
}

/**
 * Handle network errors (no response received)
 */
function handleNetworkError(): void {
  console.error('[API] Network Error: Unable to connect to server')
}

/**
 * Handle request setup errors
 */
function handleRequestError(error: AxiosError): void {
  console.error('[API] Request Error:', error.message)
}

/**
 * Setup request retry logic
 */
export function setupRequestRetry(client: AxiosInstance, maxRetries: number = 3): void {
  client.interceptors.response.use(undefined, async (error: AxiosError) => {
    const config = error.config as InternalAxiosRequestConfig & { _retry?: number }

    // Don't retry if:
    // - No config available
    // - Already exceeded max retries
    // - Request method is not GET
    // - Status is 4xx (client error)
    if (
      !config ||
      (config._retry && config._retry >= maxRetries) ||
      config.method?.toUpperCase() !== 'GET' ||
      (error.response && error.response.status >= 400 && error.response.status < 500)
    ) {
      return Promise.reject(error)
    }

    // Increment retry count
    config._retry = (config._retry || 0) + 1

    // Calculate exponential backoff delay
    const delay = Math.min(1000 * 2 ** (config._retry - 1), 10000)

    // Wait before retrying
    await new Promise((resolve) => setTimeout(resolve, delay))

    // Retry the request
    return client(config)
  })
}

/**
 * Setup all interceptors
 */
export function setupInterceptors(client: AxiosInstance): void {
  setupRequestInterceptors(client)
  setupResponseInterceptors(client)
  setupRequestRetry(client, 2) // Max 2 retries for failed requests
}
