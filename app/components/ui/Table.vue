<script setup lang="ts" generic="T extends Record<string, unknown>">
import { ref, computed } from 'vue'

interface Column<T> {
  key: keyof T | string
  label: string
  sortable?: boolean
  class?: string
  formatter?: (value: unknown, row: T) => string
}

interface Props {
  columns: Column<T>[]
  data: T[]
  loading?: boolean
  emptyMessage?: string
  sortBy?: string
  sortDirection?: 'asc' | 'desc'
}

const props = withDefaults(defineProps<Props>(), {
  loading: false,
  emptyMessage: 'Nenhum registro encontrado',
  sortBy: '',
  sortDirection: 'asc',
})

const emit = defineEmits<{
  sort: [key: string, direction: 'asc' | 'desc']
  rowClick: [row: T]
}>()

const currentSortBy = ref(props.sortBy)
const currentSortDirection = ref<'asc' | 'desc'>(props.sortDirection)

const handleSort = (column: Column<T>) => {
  if (!column.sortable) return

  const key = String(column.key)
  if (currentSortBy.value === key) {
    currentSortDirection.value = currentSortDirection.value === 'asc' ? 'desc' : 'asc'
  } else {
    currentSortBy.value = key
    currentSortDirection.value = 'asc'
  }

  emit('sort', key, currentSortDirection.value)
}

const getCellValue = (row: T, column: Column<T>) => {
  const value = row[column.key as keyof T]
  if (column.formatter) {
    return column.formatter(value, row)
  }
  return value
}
</script>

<template>
  <div class="w-full overflow-x-auto">
    <table class="min-w-full divide-y divide-gray-200">
      <thead class="bg-gray-50">
        <tr>
          <th
            v-for="column in columns"
            :key="String(column.key)"
            :class="[
              'px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider',
              column.sortable ? 'cursor-pointer hover:bg-gray-100' : '',
              column.class,
            ]"
            @click="handleSort(column)"
          >
            <div class="flex items-center gap-2">
              <span>{{ column.label }}</span>
              <span v-if="column.sortable && currentSortBy === String(column.key)" class="text-sm">
                {{ currentSortDirection === 'asc' ? '↑' : '↓' }}
              </span>
            </div>
          </th>
        </tr>
      </thead>
      <tbody v-if="!loading && data.length > 0" class="bg-white divide-y divide-gray-200">
        <tr
          v-for="(row, index) in data"
          :key="index"
          class="hover:bg-gray-50 cursor-pointer transition-colors"
          @click="emit('rowClick', row)"
        >
          <td
            v-for="column in columns"
            :key="String(column.key)"
            class="px-6 py-4 whitespace-nowrap text-sm text-gray-900"
          >
            {{ getCellValue(row, column) }}
          </td>
        </tr>
      </tbody>
      <tbody v-else-if="loading">
        <tr>
          <td :colspan="columns.length" class="px-6 py-12 text-center text-gray-500">
            <Loading />
          </td>
        </tr>
      </tbody>
      <tbody v-else>
        <tr>
          <td :colspan="columns.length" class="px-6 py-12 text-center text-gray-500">
            {{ emptyMessage }}
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>
