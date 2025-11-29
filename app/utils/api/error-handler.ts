/**
 * API Error Handler Utilities
 *
 * Functions for parsing, formatting, and handling API errors
 */

import type { AxiosError } from 'axios'
import type {
  ApiError,
  ApiErrorResponse,
  ValidationErrors,
  JsonApiError,
} from '~/types/api'

/**
 * Check if error is an Axios error
 */
export function isAxiosError(error: unknown): error is AxiosError {
  return (
    typeof error === 'object' &&
    error !== null &&
    'isAxiosError' in error &&
    (error as { isAxiosError: boolean }).isAxiosError === true
  )
}

/**
 * Check if error has a response
 */
export function hasErrorResponse(error: unknown): error is AxiosError<ApiErrorResponse> {
  return isAxiosError(error) && error.response !== undefined
}

/**
 * Get error message from various error types
 */
export function getErrorMessage(error: unknown, fallback: string = 'Ocorreu um erro inesperado'): string {
  // Handle string errors
  if (typeof error === 'string') {
    return error
  }

  // Handle Error objects
  if (error instanceof Error) {
    // Handle Axios errors with response
    if (hasErrorResponse(error)) {
      return (
        error.response.data?.message ||
        error.response.statusText ||
        error.message ||
        fallback
      )
    }

    return error.message || fallback
  }

  // Handle plain objects with message
  if (typeof error === 'object' && error !== null && 'message' in error) {
    return String((error as { message: unknown }).message) || fallback
  }

  return fallback
}

/**
 * Get validation errors from API response
 */
export function getValidationErrors(error: unknown): ValidationErrors | null {
  if (!hasErrorResponse(error)) {
    return null
  }

  const errors = error.response.data?.errors

  if (!errors || typeof errors !== 'object') {
    return null
  }

  return errors as ValidationErrors
}

/**
 * Get first validation error message for a field
 */
export function getFieldError(
  errors: ValidationErrors | null,
  field: string
): string | undefined {
  if (!errors || !errors[field]) {
    return undefined
  }

  const fieldErrors = errors[field]
  return Array.isArray(fieldErrors) && fieldErrors.length > 0
    ? fieldErrors[0]
    : undefined
}

/**
 * Get all validation error messages as a flat array
 */
export function getAllErrorMessages(errors: ValidationErrors | null): string[] {
  if (!errors) {
    return []
  }

  const messages: string[] = []

  Object.values(errors).forEach((fieldErrors) => {
    if (Array.isArray(fieldErrors)) {
      messages.push(...fieldErrors)
    }
  })

  return messages
}

/**
 * Format validation errors for display
 */
export function formatValidationErrors(errors: ValidationErrors | null): string {
  const messages = getAllErrorMessages(errors)

  if (messages.length === 0) {
    return ''
  }

  if (messages.length === 1) {
    return messages[0]
  }

  return messages.map((msg, index) => `${index + 1}. ${msg}`).join('\n')
}

/**
 * Get HTTP status code from error
 */
export function getErrorStatus(error: unknown): number | null {
  if (hasErrorResponse(error)) {
    return error.response.status
  }

  return null
}

/**
 * Get error code from response
 */
export function getErrorCode(error: unknown): string | null {
  if (hasErrorResponse(error)) {
    return error.response.data?.code || null
  }

  return null
}

/**
 * Check if error is a network error (no response)
 */
export function isNetworkError(error: unknown): boolean {
  return isAxiosError(error) && !error.response && !!error.request
}

/**
 * Check if error is a timeout error
 */
export function isTimeoutError(error: unknown): boolean {
  return isAxiosError(error) && error.code === 'ECONNABORTED'
}

/**
 * Check if error is a cancellation error
 */
export function isCancelError(error: unknown): boolean {
  return isAxiosError(error) && error.code === 'ERR_CANCELED'
}

/**
 * Check if error is a validation error (422)
 */
export function isValidationError(error: unknown): boolean {
  return getErrorStatus(error) === 422
}

/**
 * Check if error is unauthorized (401)
 */
export function isUnauthorizedError(error: unknown): boolean {
  return getErrorStatus(error) === 401
}

/**
 * Check if error is forbidden (403)
 */
export function isForbiddenError(error: unknown): boolean {
  return getErrorStatus(error) === 403
}

/**
 * Check if error is not found (404)
 */
export function isNotFoundError(error: unknown): boolean {
  return getErrorStatus(error) === 404
}

/**
 * Check if error is server error (5xx)
 */
export function isServerError(error: unknown): boolean {
  const status = getErrorStatus(error)
  return status !== null && status >= 500 && status < 600
}

/**
 * Parse JSON:API error format
 */
export function parseJsonApiErrors(errors: JsonApiError[]): string[] {
  return errors.map((error) => {
    if (error.detail) {
      return error.detail
    }

    if (error.title) {
      return error.title
    }

    return 'Erro desconhecido'
  })
}

/**
 * Create a user-friendly error object
 */
export interface FriendlyError {
  title: string
  message: string
  details?: string[]
  canRetry: boolean
  status?: number
  code?: string
}

/**
 * Convert error to friendly error object
 */
export function toFriendlyError(error: unknown): FriendlyError {
  // Handle cancellation errors
  if (isCancelError(error)) {
    return {
      title: 'Requisição Cancelada',
      message: 'A requisição foi cancelada.',
      canRetry: true,
    }
  }

  // Handle timeout errors
  if (isTimeoutError(error)) {
    return {
      title: 'Tempo Esgotado',
      message: 'A requisição demorou muito tempo e foi cancelada.',
      canRetry: true,
    }
  }

  // Handle network errors
  if (isNetworkError(error)) {
    return {
      title: 'Erro de Conexão',
      message: 'Não foi possível conectar ao servidor.',
      details: ['Verifique sua conexão com a internet.'],
      canRetry: true,
    }
  }

  // Handle validation errors
  if (isValidationError(error)) {
    const validationErrors = getValidationErrors(error)
    const messages = getAllErrorMessages(validationErrors)

    return {
      title: 'Erro de Validação',
      message: 'Alguns campos possuem erros.',
      details: messages,
      canRetry: false,
      status: 422,
    }
  }

  // Handle unauthorized errors
  if (isUnauthorizedError(error)) {
    return {
      title: 'Não Autorizado',
      message: 'Você não está autenticado ou sua sessão expirou.',
      canRetry: false,
      status: 401,
    }
  }

  // Handle forbidden errors
  if (isForbiddenError(error)) {
    return {
      title: 'Acesso Negado',
      message: 'Você não tem permissão para acessar este recurso.',
      canRetry: false,
      status: 403,
    }
  }

  // Handle not found errors
  if (isNotFoundError(error)) {
    return {
      title: 'Não Encontrado',
      message: 'O recurso solicitado não foi encontrado.',
      canRetry: false,
      status: 404,
    }
  }

  // Handle server errors
  if (isServerError(error)) {
    return {
      title: 'Erro no Servidor',
      message: 'Ocorreu um erro no servidor.',
      details: ['Tente novamente mais tarde.'],
      canRetry: true,
      status: getErrorStatus(error) || 500,
    }
  }

  // Handle generic errors
  return {
    title: 'Erro',
    message: getErrorMessage(error),
    canRetry: false,
    status: getErrorStatus(error) || undefined,
    code: getErrorCode(error) || undefined,
  }
}

/**
 * Log error to console in development
 */
export function logError(error: unknown, context?: string): void {
  if (import.meta.dev) {
    const prefix = context ? `[${context}]` : '[Error]'
    console.error(prefix, error)

    if (hasErrorResponse(error)) {
      console.error(`${prefix} Response:`, error.response.data)
    }
  }
}

/**
 * Report error to external service (e.g., Sentry)
 */
export function reportError(error: unknown, context?: Record<string, unknown>): void {
  // TODO: Implement error reporting to external service
  // Example: Sentry.captureException(error, { extra: context })

  if (import.meta.dev) {
    console.warn('[Error Reporting]', error, context)
  }
}
