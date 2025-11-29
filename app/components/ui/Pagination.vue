<script setup lang="ts">
import { computed } from 'vue'

interface Props {
  currentPage: number
  totalPages: number
  perPage?: number
  total?: number
  showPageSize?: boolean
  pageSizeOptions?: number[]
}

const props = withDefaults(defineProps<Props>(), {
  perPage: 25,
  total: 0,
  showPageSize: true,
  pageSizeOptions: () => [10, 25, 50, 100],
})

const emit = defineEmits<{
  'update:currentPage': [page: number]
  'update:perPage': [perPage: number]
}>()

const { t } = useI18n()

const pages = computed(() => {
  const result: (number | string)[] = []
  const maxVisible = 7

  if (props.totalPages <= maxVisible) {
    for (let i = 1; i <= props.totalPages; i++) {
      result.push(i)
    }
  } else {
    if (props.currentPage <= 3) {
      for (let i = 1; i <= 4; i++) result.push(i)
      result.push('...')
      result.push(props.totalPages)
    } else if (props.currentPage >= props.totalPages - 2) {
      result.push(1)
      result.push('...')
      for (let i = props.totalPages - 3; i <= props.totalPages; i++) result.push(i)
    } else {
      result.push(1)
      result.push('...')
      for (let i = props.currentPage - 1; i <= props.currentPage + 1; i++) result.push(i)
      result.push('...')
      result.push(props.totalPages)
    }
  }

  return result
})

const goToPage = (page: number) => {
  if (page < 1 || page > props.totalPages || page === props.currentPage) return
  emit('update:currentPage', page)
}

const changePageSize = (size: number) => {
  emit('update:perPage', size)
  emit('update:currentPage', 1) // Reset to first page
}
</script>

<template>
  <div class="flex items-center justify-between px-4 py-3 bg-white border-t border-gray-200 sm:px-6">
    <div class="flex justify-between flex-1 sm:hidden">
      <Button
        variant="outline"
        :disabled="currentPage === 1"
        @click="goToPage(currentPage - 1)"
      >
        {{ t('common.actions.back') }}
      </Button>
      <Button
        variant="outline"
        :disabled="currentPage === totalPages"
        @click="goToPage(currentPage + 1)"
      >
        {{ t('common.actions.next') }}
      </Button>
    </div>

    <div class="hidden sm:flex sm:flex-1 sm:items-center sm:justify-between">
      <div class="flex items-center gap-4">
        <p class="text-sm text-gray-700">
          Mostrando
          <span class="font-medium">{{ (currentPage - 1) * perPage + 1 }}</span>
          até
          <span class="font-medium">{{ Math.min(currentPage * perPage, total) }}</span>
          de
          <span class="font-medium">{{ total }}</span>
          resultados
        </p>

        <Select
          v-if="showPageSize"
          :model-value="String(perPage)"
          class="w-20"
          @update:model-value="changePageSize(Number($event))"
        >
          <option v-for="size in pageSizeOptions" :key="size" :value="String(size)">
            {{ size }}
          </option>
        </Select>
      </div>

      <nav class="inline-flex -space-x-px rounded-md shadow-sm" aria-label="Pagination">
        <button
          :disabled="currentPage === 1"
          class="relative inline-flex items-center px-2 py-2 text-gray-400 rounded-l-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
          @click="goToPage(currentPage - 1)"
        >
          <span class="sr-only">Anterior</span>
          <svg class="w-5 h-5" viewBox="0 0 20 20" fill="currentColor">
            <path fill-rule="evenodd" d="M12.79 5.23a.75.75 0 01-.02 1.06L8.832 10l3.938 3.71a.75.75 0 11-1.04 1.08l-4.5-4.25a.75.75 0 010-1.08l4.5-4.25a.75.75 0 011.06.02z" clip-rule="evenodd" />
          </svg>
        </button>

        <button
          v-for="(page, index) in pages"
          :key="index"
          :disabled="page === '...'"
          :class="[
            'relative inline-flex items-center px-4 py-2 text-sm font-medium',
            page === currentPage
              ? 'z-10 bg-blue-600 text-white'
              : 'text-gray-700 hover:bg-gray-50',
            page === '...' ? 'cursor-default' : '',
          ]"
          @click="typeof page === 'number' && goToPage(page)"
        >
          {{ page }}
        </button>

        <button
          :disabled="currentPage === totalPages"
          class="relative inline-flex items-center px-2 py-2 text-gray-400 rounded-r-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
          @click="goToPage(currentPage + 1)"
        >
          <span class="sr-only">Próximo</span>
          <svg class="w-5 h-5" viewBox="0 0 20 20" fill="currentColor">
            <path fill-rule="evenodd" d="M7.21 14.77a.75.75 0 01.02-1.06L11.168 10 7.23 6.29a.75.75 0 111.04-1.08l4.5 4.25a.75.75 0 010 1.08l-4.5 4.25a.75.75 0 01-1.06-.02z" clip-rule="evenodd" />
          </svg>
        </button>
      </nav>
    </div>
  </div>
</template>
