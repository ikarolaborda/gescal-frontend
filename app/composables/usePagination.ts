/**
 * Pagination Composable
 *
 * Composable for managing paginated data
 */

import type { Ref } from 'vue'
import type { PaginationState } from '~/types/global'
import type { PaginationMeta } from '~/types/entities'

export interface UsePaginationOptions {
  initialPage?: number
  initialPageSize?: number
  pageSizes?: number[]
}

export interface UsePaginationReturn {
  page: Ref<number>
  pageSize: Ref<number>
  total: Ref<number>
  totalPages: Ref<number>
  pageSizes: number[]

  hasNextPage: Ref<boolean>
  hasPrevPage: Ref<boolean>
  from: Ref<number>
  to: Ref<number>

  setPage: (page: number) => void
  setPageSize: (size: number) => void
  setTotal: (total: number) => void
  nextPage: () => void
  prevPage: () => void
  firstPage: () => void
  lastPage: () => void
  setFromMeta: (meta: PaginationMeta) => void
  getQueryParams: () => { page: number; per_page: number }
}

/**
 * Pagination state management
 */
export function usePagination(
  options: UsePaginationOptions = {}
): UsePaginationReturn {
  const {
    initialPage = 1,
    initialPageSize = 10,
    pageSizes = [10, 25, 50, 100],
  } = options

  const page = ref(initialPage)
  const pageSize = ref(initialPageSize)
  const total = ref(0)

  const totalPages = computed(() => Math.ceil(total.value / pageSize.value) || 1)

  const hasNextPage = computed(() => page.value < totalPages.value)
  const hasPrevPage = computed(() => page.value > 1)

  const from = computed(() => {
    if (total.value === 0) return 0
    return (page.value - 1) * pageSize.value + 1
  })

  const to = computed(() => {
    const last = page.value * pageSize.value
    return Math.min(last, total.value)
  })

  const setPage = (newPage: number) => {
    if (newPage < 1 || newPage > totalPages.value) {
      return
    }
    page.value = newPage
  }

  const setPageSize = (size: number) => {
    pageSize.value = size
    // Reset to first page when changing page size
    page.value = 1
  }

  const setTotal = (newTotal: number) => {
    total.value = newTotal
  }

  const nextPage = () => {
    if (hasNextPage.value) {
      page.value++
    }
  }

  const prevPage = () => {
    if (hasPrevPage.value) {
      page.value--
    }
  }

  const firstPage = () => {
    page.value = 1
  }

  const lastPage = () => {
    page.value = totalPages.value
  }

  const setFromMeta = (meta: PaginationMeta) => {
    page.value = meta.current_page
    pageSize.value = meta.per_page
    total.value = meta.total
  }

  const getQueryParams = () => ({
    page: page.value,
    per_page: pageSize.value,
  })

  return {
    page,
    pageSize,
    total,
    totalPages,
    pageSizes,

    hasNextPage,
    hasPrevPage,
    from,
    to,

    setPage,
    setPageSize,
    setTotal,
    nextPage,
    prevPage,
    firstPage,
    lastPage,
    setFromMeta,
    getQueryParams,
  }
}
