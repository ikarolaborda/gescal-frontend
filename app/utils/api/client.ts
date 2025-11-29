/**
 * API Client Configuration
 *
 * Axios instance with base configuration for communicating with the Laravel backend
 */

import axios from 'axios'
import type { AxiosInstance, AxiosRequestConfig, AxiosResponse } from 'axios'
import type { ApiClientConfig } from '~/types/api'

/**
 * Create and configure the Axios instance
 * This function should be called from a plugin where runtime config is available
 */
export function createApiClient(config: ApiClientConfig): AxiosInstance {
  const client = axios.create({
    baseURL: config.baseURL,
    timeout: config.timeout || 30000,
    headers: {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
      'X-Requested-With': 'XMLHttpRequest',
      ...config.headers,
    },
    withCredentials: config.withCredentials ?? true,
  })

  return client
}

/**
 * Get API client from Nuxt context
 * Use this in composables and components
 */
export function useApiClient(): AxiosInstance {
  const { $api } = useNuxtApp()
  return $api
}

/**
 * Set authentication token on API client
 */
export function setAuthToken(client: AxiosInstance, token: string | null): void {
  if (token) {
    client.defaults.headers.common['Authorization'] = `Bearer ${token}`
  } else {
    delete client.defaults.headers.common['Authorization']
  }
}

/**
 * Clear authentication token from API client
 */
export function clearAuthToken(client: AxiosInstance): void {
  setAuthToken(client, null)
}

/**
 * Update API client base URL
 */
export function setBaseURL(client: AxiosInstance, baseURL: string): void {
  client.defaults.baseURL = baseURL
}

/**
 * Get current API client configuration
 */
export function getClientConfig(client: AxiosInstance): Partial<ApiClientConfig> {
  return {
    baseURL: client.defaults.baseURL,
    timeout: client.defaults.timeout,
    headers: client.defaults.headers as Record<string, string>,
    withCredentials: client.defaults.withCredentials,
  }
}
