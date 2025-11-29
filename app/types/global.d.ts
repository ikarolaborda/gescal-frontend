/**
 * Global Type Definitions
 *
 * Shared types, utilities, and ambient declarations for the application
 */

import type { UserRole } from './enums'
import type { User, Organization } from './entities'

/**
 * Authentication State
 */
export interface AuthState {
  user: User | null
  organization: Organization | null
  token: string | null
  isAuthenticated: boolean
  isLoading: boolean
  error: string | null
}

/**
 * UI State
 */
export interface UIState {
  sidebarOpen: boolean
  theme: 'light' | 'dark' | 'auto'
  locale: string
  notifications: ToastNotification[]
  modals: Record<string, boolean>
  loading: Record<string, boolean>
}

/**
 * Toast Notification
 */
export interface ToastNotification {
  id: string
  type: 'success' | 'error' | 'warning' | 'info'
  title?: string
  message: string
  duration?: number
  dismissible?: boolean
  action?: {
    label: string
    callback: () => void
  }
}

/**
 * Modal Configuration
 */
export interface ModalConfig {
  id: string
  title?: string
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'full'
  closable?: boolean
  persistent?: boolean
  component?: unknown
  props?: Record<string, unknown>
  onClose?: () => void
  onConfirm?: () => void | Promise<void>
}

/**
 * Form Field Configuration
 */
export interface FormField<T = unknown> {
  name: string
  label: string
  type: 'text' | 'email' | 'password' | 'number' | 'date' | 'select' | 'textarea' | 'checkbox' | 'radio' | 'file'
  value?: T
  placeholder?: string
  required?: boolean
  disabled?: boolean
  readonly?: boolean
  min?: number | string
  max?: number | string
  pattern?: string
  options?: SelectOption[]
  multiple?: boolean
  accept?: string
  rows?: number
  hint?: string
  error?: string
  validate?: (value: T) => string | undefined
}

/**
 * Select Option
 */
export interface SelectOption<T = string | number> {
  label: string
  value: T
  disabled?: boolean
  icon?: string
  description?: string
}

/**
 * Form State
 */
export interface FormState<T = Record<string, unknown>> {
  values: T
  errors: Partial<Record<keyof T, string>>
  touched: Partial<Record<keyof T, boolean>>
  isValid: boolean
  isSubmitting: boolean
  isDirty: boolean
}

/**
 * Data Table Column
 */
export interface DataTableColumn<T = Record<string, unknown>> {
  key: string
  label: string
  sortable?: boolean
  filterable?: boolean
  searchable?: boolean
  width?: string
  minWidth?: string
  align?: 'left' | 'center' | 'right'
  fixed?: 'left' | 'right'
  render?: (row: T, column: DataTableColumn<T>) => string | unknown
  headerClass?: string
  cellClass?: string | ((row: T) => string)
}

/**
 * Data Table Configuration
 */
export interface DataTableConfig<T = Record<string, unknown>> {
  columns: DataTableColumn<T>[]
  data: T[]
  loading?: boolean
  selectable?: boolean
  selectedRows?: T[]
  pagination?: {
    current: number
    pageSize: number
    total: number
    pageSizes?: number[]
  }
  sort?: {
    key: string
    direction: 'asc' | 'desc'
  }
  filters?: Record<string, unknown>
  emptyText?: string
  rowKey?: string
  onSort?: (key: string, direction: 'asc' | 'desc') => void
  onFilter?: (filters: Record<string, unknown>) => void
  onPageChange?: (page: number, pageSize: number) => void
  onSelectionChange?: (rows: T[]) => void
  onRowClick?: (row: T) => void
}

/**
 * Breadcrumb Item
 */
export interface BreadcrumbItem {
  label: string
  to?: string
  icon?: string
  active?: boolean
}

/**
 * Menu Item
 */
export interface MenuItem {
  label: string
  to?: string
  icon?: string
  badge?: string | number
  children?: MenuItem[]
  roles?: UserRole[]
  divider?: boolean
  external?: boolean
  action?: () => void
}

/**
 * Page Meta
 */
export interface PageMeta {
  title?: string
  description?: string
  keywords?: string[]
  ogImage?: string
  requiresAuth?: boolean
  roles?: UserRole[]
  layout?: string
}

/**
 * Async Data State
 */
export interface AsyncDataState<T> {
  data: T | null
  pending: boolean
  error: Error | null
  refresh: () => Promise<void>
}

/**
 * Pagination State
 */
export interface PaginationState {
  page: number
  pageSize: number
  total: number
  totalPages: number
}

/**
 * Filter State
 */
export interface FilterState {
  [key: string]: unknown
}

/**
 * Sort State
 */
export interface SortState {
  key: string
  direction: 'asc' | 'desc'
}

/**
 * Search State
 */
export interface SearchState {
  query: string
  fields: string[]
  debounce: number
}

/**
 * File Upload State
 */
export interface FileUploadState {
  file: File | null
  uploading: boolean
  progress: number
  error: string | null
  url: string | null
}

/**
 * Chart Data Point
 */
export interface ChartDataPoint {
  label: string
  value: number
  color?: string
  meta?: Record<string, unknown>
}

/**
 * Chart Configuration
 */
export interface ChartConfig {
  type: 'line' | 'bar' | 'pie' | 'doughnut' | 'area'
  data: ChartDataPoint[]
  title?: string
  xAxisLabel?: string
  yAxisLabel?: string
  legend?: boolean
  tooltip?: boolean
  responsive?: boolean
}

/**
 * Permission Check
 */
export interface PermissionCheck {
  can: (permission: string) => boolean
  canAny: (permissions: string[]) => boolean
  canAll: (permissions: string[]) => boolean
  hasRole: (role: UserRole) => boolean
  hasAnyRole: (roles: UserRole[]) => boolean
}

/**
 * Route Meta Extension
 */
declare module 'vue-router' {
  interface RouteMeta {
    title?: string
    requiresAuth?: boolean
    roles?: UserRole[]
    permissions?: string[]
    layout?: string
    breadcrumb?: BreadcrumbItem[]
  }
}

/**
 * Nuxt Runtime Config Extension
 */
declare module '@nuxt/schema' {
  interface PublicRuntimeConfig {
    apiBase: string
    appName: string
  }
}

/**
 * Component Props Utility
 */
export type ComponentProps<C> = C extends new (...args: unknown[]) => unknown
  ? InstanceType<C>['$props']
  : never

/**
 * Nullable
 */
export type Nullable<T> = T | null

/**
 * Optional
 */
export type Optional<T> = T | undefined

/**
 * MaybeRef - value that might be a ref
 */
export type MaybeRef<T> = T | import('vue').Ref<T>

/**
 * DeepPartial - make all properties optional recursively
 */
export type DeepPartial<T> = {
  [P in keyof T]?: T[P] extends object ? DeepPartial<T[P]> : T[P]
}

/**
 * DeepReadonly - make all properties readonly recursively
 */
export type DeepReadonly<T> = {
  readonly [P in keyof T]: T[P] extends object ? DeepReadonly<T[P]> : T[P]
}

/**
 * Awaitable - value or promise of value
 */
export type Awaitable<T> = T | Promise<T>

/**
 * Function with arguments
 */
export type Fn<Args extends unknown[] = unknown[], Return = void> = (
  ...args: Args
) => Return

/**
 * Async function with arguments
 */
export type AsyncFn<Args extends unknown[] = unknown[], Return = void> = (
  ...args: Args
) => Promise<Return>

/**
 * Event handler
 */
export type EventHandler<E = Event> = (event: E) => void

/**
 * Debounced function
 */
export interface DebouncedFn<T extends Fn> {
  (...args: Parameters<T>): void
  cancel: () => void
  flush: () => void
}

/**
 * Throttled function
 */
export interface ThrottledFn<T extends Fn> {
  (...args: Parameters<T>): void
  cancel: () => void
}

/**
 * Validation Rule
 */
export type ValidationRule<T = unknown> = (value: T) => string | boolean | Promise<string | boolean>

/**
 * Validation Rules Object
 */
export type ValidationRules<T extends Record<string, unknown>> = {
  [K in keyof T]?: ValidationRule<T[K]> | ValidationRule<T[K]>[]
}

/**
 * Comparison Function
 */
export type CompareFn<T> = (a: T, b: T) => number

/**
 * Predicate Function
 */
export type PredicateFn<T> = (value: T, index: number, array: T[]) => boolean

/**
 * Mapper Function
 */
export type MapperFn<T, R> = (value: T, index: number, array: T[]) => R

/**
 * Reducer Function
 */
export type ReducerFn<T, R> = (accumulator: R, value: T, index: number, array: T[]) => R

/**
 * Key-Value Pair
 */
export interface KeyValuePair<K = string, V = unknown> {
  key: K
  value: V
}

/**
 * Dictionary/Map type
 */
export type Dictionary<T = unknown> = Record<string, T>

/**
 * ID type (string or number)
 */
export type ID = string | number

/**
 * Timestamp string (ISO 8601)
 */
export type Timestamp = string

/**
 * Date range
 */
export interface DateRange {
  start: Date | Timestamp
  end: Date | Timestamp
}

/**
 * Coordinates
 */
export interface Coordinates {
  latitude: number
  longitude: number
}

/**
 * Address format
 */
export interface AddressFormat {
  street: string
  number?: string
  complement?: string
  neighborhood: string
  city: string
  state: string
  zipCode: string
  country?: string
}

/**
 * Money amount (in cents)
 */
export type MoneyAmount = number

/**
 * Percentage (0-100)
 */
export type Percentage = number

/**
 * API Version
 */
export type ApiVersion = 'v1' | 'v2'

/**
 * Environment
 */
export type Environment = 'development' | 'staging' | 'production' | 'test'

/**
 * Log Level
 */
export type LogLevel = 'debug' | 'info' | 'warn' | 'error'

/**
 * Color Variant
 */
export type ColorVariant =
  | 'primary'
  | 'secondary'
  | 'success'
  | 'danger'
  | 'warning'
  | 'info'
  | 'light'
  | 'dark'

/**
 * Size Variant
 */
export type SizeVariant = 'xs' | 'sm' | 'md' | 'lg' | 'xl'

/**
 * Position
 */
export type Position = 'top' | 'right' | 'bottom' | 'left' | 'center'

/**
 * Alignment
 */
export type Alignment = 'start' | 'center' | 'end' | 'between' | 'around'

/**
 * Breakpoint
 */
export type Breakpoint = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'

/**
 * Global Window extensions
 */
declare global {
  interface Window {
    __GESCAL_APP__?: {
      version: string
      environment: Environment
      apiBase: string
    }
  }
}

export {}
