<template>
  <nav v-if="items.length > 0" aria-label="Breadcrumb" class="flex items-center gap-2 text-sm">
    <NuxtLink
      to="/"
      class="text-gray-500 hover:text-primary-600 transition-colors"
    >
      🏠
    </NuxtLink>

    <template v-for="(item, index) in items" :key="item.to || index">
      <span class="text-gray-400">/</span>

      <NuxtLink
        v-if="item.to && !item.active"
        :to="item.to"
        class="text-gray-500 hover:text-primary-600 transition-colors"
      >
        <span v-if="item.icon" class="mr-1">{{ item.icon }}</span>
        {{ item.label }}
      </NuxtLink>

      <span
        v-else
        class="text-gray-900 font-medium"
        :aria-current="item.active ? 'page' : undefined"
      >
        <span v-if="item.icon" class="mr-1">{{ item.icon }}</span>
        {{ item.label }}
      </span>
    </template>
  </nav>
</template>

<script setup lang="ts">
import type { BreadcrumbItem } from '~/types/global'

const route = useRoute()

const items = computed<BreadcrumbItem[]>(() => {
  // Get breadcrumbs from route meta or generate from path
  if (route.meta.breadcrumb && Array.isArray(route.meta.breadcrumb)) {
    return route.meta.breadcrumb
  }

  // Generate breadcrumbs from path segments
  const segments = route.path.split('/').filter(Boolean)
  const breadcrumbs: BreadcrumbItem[] = []

  segments.forEach((segment, index) => {
    const path = '/' + segments.slice(0, index + 1).join('/')
    const isLast = index === segments.length - 1

    breadcrumbs.push({
      label: segment.charAt(0).toUpperCase() + segment.slice(1).replace(/-/g, ' '),
      to: isLast ? undefined : path,
      active: isLast,
    })
  })

  return breadcrumbs
})
</script>
