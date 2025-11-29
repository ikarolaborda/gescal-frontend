/**
 * Filter Composable
 *
 * Composable for managing data filtering and search
 */

import type { Ref } from 'vue'
import type { FilterState, SearchState, SortState } from '~/types/global'

export interface UseFilterOptions {
  initialFilters?: FilterState
  initialSort?: SortState
  initialSearch?: string
  searchDebounce?: number
}

export interface UseFilterReturn {
  filters: Ref<FilterState>
  sort: Ref<SortState | null>
  search: Ref<string>
  debouncedSearch: Ref<string>

  setFilter: (key: string, value: unknown) => void
  removeFilter: (key: string) => void
  clearFilters: () => void
  setSort: (key: string, direction: 'asc' | 'desc') => void
  toggleSort: (key: string) => void
  clearSort: () => void
  setSearch: (query: string) => void
  clearSearch: () => void
  reset: () => void
  getQueryParams: () => Record<string, unknown>
  hasActiveFilters: Ref<boolean>
}

/**
 * Filter and search state management
 */
export function useFilter(options: UseFilterOptions = {}): UseFilterReturn {
  const {
    initialFilters = {},
    initialSort = null,
    initialSearch = '',
    searchDebounce = 300,
  } = options

  const filters = ref<FilterState>({ ...initialFilters })
  const sort = ref<SortState | null>(initialSort)
  const search = ref(initialSearch)
  const debouncedSearch = refDebounced(search, searchDebounce)

  const hasActiveFilters = computed(() => {
    return (
      Object.keys(filters.value).length > 0 ||
      sort.value !== null ||
      search.value !== ''
    )
  })

  const setFilter = (key: string, value: unknown) => {
    if (value === null || value === undefined || value === '') {
      delete filters.value[key]
    } else {
      filters.value[key] = value
    }
  }

  const removeFilter = (key: string) => {
    delete filters.value[key]
  }

  const clearFilters = () => {
    filters.value = {}
  }

  const setSort = (key: string, direction: 'asc' | 'desc') => {
    sort.value = { key, direction }
  }

  const toggleSort = (key: string) => {
    if (!sort.value || sort.value.key !== key) {
      setSort(key, 'asc')
    } else if (sort.value.direction === 'asc') {
      setSort(key, 'desc')
    } else {
      clearSort()
    }
  }

  const clearSort = () => {
    sort.value = null
  }

  const setSearch = (query: string) => {
    search.value = query
  }

  const clearSearch = () => {
    search.value = ''
  }

  const reset = () => {
    clearFilters()
    clearSort()
    clearSearch()
  }

  const getQueryParams = (): Record<string, unknown> => {
    const params: Record<string, unknown> = {
      ...filters.value,
    }

    if (sort.value) {
      params.sort = `${sort.value.direction === 'desc' ? '-' : ''}${sort.value.key}`
    }

    if (debouncedSearch.value) {
      params.search = debouncedSearch.value
    }

    return params
  }

  return {
    filters,
    sort,
    search,
    debouncedSearch,

    setFilter,
    removeFilter,
    clearFilters,
    setSort,
    toggleSort,
    clearSort,
    setSearch,
    clearSearch,
    reset,
    getQueryParams,
    hasActiveFilters,
  }
}

/**
 * Helper function for debounced ref (simplified implementation)
 */
function refDebounced<T>(source: Ref<T>, delay: number): Ref<T> {
  const debounced = ref(source.value) as Ref<T>
  let timeout: ReturnType<typeof setTimeout> | null = null

  watch(source, (newValue) => {
    if (timeout) {
      clearTimeout(timeout)
    }

    timeout = setTimeout(() => {
      debounced.value = newValue
    }, delay)
  })

  return debounced
}
