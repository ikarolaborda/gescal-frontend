/**
 * API Composable
 *
 * Composable for making API requests with loading states and error handling
 */

import type { Ref } from 'vue'
import type { AxiosRequestConfig, AxiosResponse } from 'axios'

export interface UseApiOptions<T> extends AxiosRequestConfig {
  immediate?: boolean
  initialData?: T
  onSuccess?: (data: T) => void
  onError?: (error: unknown) => void
  transform?: (data: unknown) => T
}

export interface UseApiReturn<T> {
  data: Ref<T | null>
  pending: Ref<boolean>
  error: Ref<unknown | null>
  execute: (config?: AxiosRequestConfig) => Promise<T | null>
  refresh: () => Promise<T | null>
}

/**
 * Make API request with reactive state
 */
export function useApi<T = unknown>(
  url: string | (() => string),
  options: UseApiOptions<T> = {}
): UseApiReturn<T> {
  const {
    immediate = true,
    initialData = null,
    onSuccess,
    onError,
    transform,
    ...axiosConfig
  } = options

  const { $api } = useNuxtApp()

  const data = ref<T | null>(initialData as T | null)
  const pending = ref(false)
  const error = ref<unknown | null>(null)

  const execute = async (config?: AxiosRequestConfig): Promise<T | null> => {
    pending.value = true
    error.value = null

    try {
      const requestUrl = typeof url === 'function' ? url() : url
      const response: AxiosResponse = await $api.request({
        ...axiosConfig,
        ...config,
        url: requestUrl,
      })

      let responseData = response.data

      // Apply transform if provided
      if (transform) {
        responseData = transform(responseData)
      }

      data.value = responseData
      onSuccess?.(responseData)

      return responseData
    } catch (err) {
      error.value = err
      onError?.(err)
      return null
    } finally {
      pending.value = false
    }
  }

  const refresh = () => execute()

  // Execute immediately if requested
  if (immediate) {
    execute()
  }

  return {
    data,
    pending,
    error,
    execute,
    refresh,
  }
}

/**
 * Fetch data from API (GET request)
 */
export function useFetch<T = unknown>(
  url: string | (() => string),
  options: UseApiOptions<T> = {}
): UseApiReturn<T> {
  return useApi<T>(url, {
    ...options,
    method: 'GET',
  })
}

/**
 * Create resource (POST request)
 */
export function usePost<T = unknown, D = unknown>(
  url: string | (() => string),
  data?: D,
  options: UseApiOptions<T> = {}
): UseApiReturn<T> {
  return useApi<T>(url, {
    ...options,
    method: 'POST',
    data,
    immediate: false, // Don't execute immediately for mutations
  })
}

/**
 * Update resource (PUT request)
 */
export function usePut<T = unknown, D = unknown>(
  url: string | (() => string),
  data?: D,
  options: UseApiOptions<T> = {}
): UseApiReturn<T> {
  return useApi<T>(url, {
    ...options,
    method: 'PUT',
    data,
    immediate: false,
  })
}

/**
 * Partially update resource (PATCH request)
 */
export function usePatch<T = unknown, D = unknown>(
  url: string | (() => string),
  data?: D,
  options: UseApiOptions<T> = {}
): UseApiReturn<T> {
  return useApi<T>(url, {
    ...options,
    method: 'PATCH',
    data,
    immediate: false,
  })
}

/**
 * Delete resource (DELETE request)
 */
export function useDelete<T = unknown>(
  url: string | (() => string),
  options: UseApiOptions<T> = {}
): UseApiReturn<T> {
  return useApi<T>(url, {
    ...options,
    method: 'DELETE',
    immediate: false,
  })
}
