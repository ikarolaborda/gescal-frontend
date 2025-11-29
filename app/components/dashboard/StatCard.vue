<script setup lang="ts">
interface Props {
  title: string
  value: number | string
  icon: string
  color?: 'blue' | 'green' | 'purple' | 'orange'
  loading?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  color: 'blue',
  loading: false,
})

const colorClasses = computed(() => {
  const colors = {
    blue: 'bg-blue-50 text-blue-600',
    green: 'bg-green-50 text-green-600',
    purple: 'bg-purple-50 text-purple-600',
    orange: 'bg-orange-50 text-orange-600',
  }
  return colors[props.color]
})
</script>

<template>
  <Card class="hover:shadow-lg transition-shadow">
    <div class="flex items-center justify-between">
      <div class="flex-1">
        <p class="text-sm font-medium text-gray-600 mb-1">
          {{ title }}
        </p>
        <p v-if="!loading" class="text-3xl font-bold text-gray-900">
          {{ value }}
        </p>
        <div v-else class="h-9 w-20 bg-gray-200 animate-pulse rounded" />
      </div>
      <div :class="['p-3 rounded-lg', colorClasses]">
        <span class="text-2xl">{{ icon }}</span>
      </div>
    </div>
  </Card>
</template>
