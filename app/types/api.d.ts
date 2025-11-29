/**
 * API Request and Response Type Definitions
 *
 * TypeScript interfaces for API communication following JSON:API 1.0 spec
 * Backend: Laravel API at gescal-api
 */

import type { HttpMethod, SortDirection, FilterOperator } from './enums'
import type { PaginatedData } from './entities'

/**
 * JSON:API Resource Object
 * Spec: https://jsonapi.org/format/#document-resource-objects
 */
export interface JsonApiResource<T = Record<string, unknown>> {
  type: string
  id: string | number
  attributes: T
  relationships?: Record<string, JsonApiRelationship>
  links?: JsonApiLinks
  meta?: Record<string, unknown>
}

/**
 * JSON:API Relationship
 */
export interface JsonApiRelationship {
  data?: JsonApiResourceIdentifier | JsonApiResourceIdentifier[] | null
  links?: JsonApiLinks
  meta?: Record<string, unknown>
}

/**
 * JSON:API Resource Identifier
 */
export interface JsonApiResourceIdentifier {
  type: string
  id: string | number
}

/**
 * JSON:API Links Object
 */
export interface JsonApiLinks {
  self?: string
  related?: string
  first?: string
  last?: string
  prev?: string | null
  next?: string | null
}

/**
 * JSON:API Document
 */
export interface JsonApiDocument<T = unknown> {
  data?: T | T[] | null
  errors?: JsonApiError[]
  meta?: Record<string, unknown>
  links?: JsonApiLinks
  included?: JsonApiResource[]
}

/**
 * JSON:API Error Object
 */
export interface JsonApiError {
  id?: string
  status?: string
  code?: string
  title?: string
  detail?: string
  source?: {
    pointer?: string
    parameter?: string
    header?: string
  }
  meta?: Record<string, unknown>
}

/**
 * Standard API Response
 */
export interface ApiResponse<T = unknown> {
  data: T
  message?: string
  meta?: Record<string, unknown>
}

/**
 * API Error Response
 */
export interface ApiErrorResponse {
  message: string
  errors?: Record<string, string[]>
  trace?: string
  code?: string
  status?: number
}

/**
 * Validation Error Details
 */
export interface ValidationErrors {
  [field: string]: string[]
}

/**
 * Authentication Responses
 */

export interface LoginRequest {
  email: string
  password: string
  remember?: boolean
}

export interface LoginResponse {
  user: JsonApiResource
  token: string
  expires_in: number
  token_type: 'Bearer'
}

export interface RegisterRequest {
  name: string
  email: string
  password: string
  password_confirmation: string
  cpf?: string
  phone?: string
  organization_id: number
}

export interface RegisterResponse {
  user: JsonApiResource
  token: string
  message: string
}

export interface RefreshTokenResponse {
  token: string
  expires_in: number
  token_type: 'Bearer'
}

export interface LogoutResponse {
  message: string
}

export interface ForgotPasswordRequest {
  email: string
}

export interface ForgotPasswordResponse {
  message: string
}

export interface ResetPasswordRequest {
  email: string
  token: string
  password: string
  password_confirmation: string
}

export interface ResetPasswordResponse {
  message: string
}

/**
 * Query Parameters
 */

export interface PaginationParams {
  page?: number
  per_page?: number
}

export interface SortParams {
  sort?: string // e.g., "name", "-created_at"
  sort_direction?: SortDirection
}

export interface FilterParams {
  [key: string]: string | number | boolean | null | undefined
}

export interface SearchParams {
  search?: string
  search_fields?: string[] // fields to search in
}

export interface IncludeParams {
  include?: string | string[] // relationships to include
}

export interface QueryParams
  extends PaginationParams,
    SortParams,
    FilterParams,
    SearchParams,
    IncludeParams {
  fields?: Record<string, string> // sparse fieldsets
}

/**
 * Filter Configuration
 */
export interface FilterConfig {
  field: string
  operator: FilterOperator
  value: unknown
}

/**
 * Request Configuration
 */
export interface RequestConfig {
  method: HttpMethod
  url: string
  params?: QueryParams
  data?: unknown
  headers?: Record<string, string>
  timeout?: number
  withCredentials?: boolean
}

/**
 * Upload Progress
 */
export interface UploadProgress {
  loaded: number
  total: number
  percentage: number
}

/**
 * File Upload Request
 */
export interface FileUploadRequest {
  file: File
  type: string
  title?: string
  description?: string
  onProgress?: (progress: UploadProgress) => void
}

/**
 * File Upload Response
 */
export interface FileUploadResponse {
  data: {
    id: number
    file_name: string
    file_path: string
    file_size: number
    mime_type: string
    url: string
  }
  message: string
}

/**
 * Batch Operation Request
 */
export interface BatchOperationRequest {
  ids: number[]
  action: string
  data?: Record<string, unknown>
}

/**
 * Batch Operation Response
 */
export interface BatchOperationResponse {
  success: number[]
  failed: number[]
  message: string
  errors?: Record<number, string>
}

/**
 * Export Request
 */
export interface ExportRequest {
  format: 'csv' | 'xlsx' | 'pdf'
  filters?: FilterParams
  fields?: string[]
  include_headers?: boolean
}

/**
 * Export Response
 */
export interface ExportResponse {
  url: string
  filename: string
  expires_at: string
  message: string
}

/**
 * Statistics Response
 */
export interface StatisticsResponse {
  [key: string]: {
    count: number
    percentage?: number
    trend?: 'up' | 'down' | 'stable'
    change?: number
  }
}

/**
 * Dashboard Summary
 */
export interface DashboardSummary {
  users: {
    total: number
    active: number
    new_this_month: number
  }
  people: {
    total: number
    active: number
    new_this_month: number
  }
  families: {
    total: number
    active: number
    new_this_month: number
  }
  benefits: {
    total: number
    active: number
    pending: number
  }
  visits: {
    scheduled: number
    completed_this_month: number
    pending: number
  }
}

/**
 * Health Check Response
 */
export interface HealthCheckResponse {
  status: 'up' | 'down'
  services: {
    database: 'up' | 'down'
    cache: 'up' | 'down'
    queue: 'up' | 'down'
  }
  timestamp: string
  version: string
}

/**
 * Autocomplete Response
 */
export interface AutocompleteResponse<T = Record<string, unknown>> {
  data: Array<{
    id: number | string
    label: string
    meta?: T
  }>
}

/**
 * Activity Log Entry
 */
export interface ActivityLogEntry {
  id: number
  user: {
    id: number
    name: string
  }
  action: string
  description: string
  subject_type: string
  subject_id: number
  properties: Record<string, unknown>
  created_at: string
}

/**
 * Notification
 */
export interface Notification {
  id: string
  type: string
  data: {
    title: string
    message: string
    action_url?: string
    icon?: string
  }
  read_at: string | null
  created_at: string
}

/**
 * Notification Preferences
 */
export interface NotificationPreferences {
  email: {
    enabled: boolean
    frequency: 'immediate' | 'daily' | 'weekly'
  }
  push: {
    enabled: boolean
  }
  types: {
    [key: string]: boolean
  }
}

/**
 * API Client Configuration
 */
export interface ApiClientConfig {
  baseURL: string
  timeout: number
  headers: Record<string, string>
  withCredentials: boolean
}

/**
 * API Error
 */
export class ApiError extends Error {
  response?: {
    status: number
    data: ApiErrorResponse
  }
  request?: unknown
  config?: RequestConfig
}

/**
 * Resource List Response (non-paginated)
 */
export interface ResourceListResponse<T> {
  data: T[]
  meta?: Record<string, unknown>
}

/**
 * Resource Single Response
 */
export interface ResourceResponse<T> {
  data: T
  meta?: Record<string, unknown>
}

/**
 * Resource Create/Update Response
 */
export interface ResourceMutationResponse<T> {
  data: T
  message: string
  meta?: Record<string, unknown>
}

/**
 * Resource Delete Response
 */
export interface ResourceDeleteResponse {
  message: string
  meta?: Record<string, unknown>
}

/**
 * Type guard for JSON:API error response
 */
export function isJsonApiError(
  response: unknown
): response is JsonApiDocument {
  return (
    typeof response === 'object' &&
    response !== null &&
    'errors' in response &&
    Array.isArray((response as JsonApiDocument).errors)
  )
}

/**
 * Type guard for API error response
 */
export function isApiError(error: unknown): error is ApiError {
  return error instanceof ApiError || (error instanceof Error && 'response' in error)
}
