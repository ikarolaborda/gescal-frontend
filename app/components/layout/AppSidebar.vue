<template>
  <aside
    :class="[
      'bg-white border-r border-gray-200 transition-all duration-300',
      'fixed lg:sticky top-16 left-0 h-[calc(100vh-4rem)] z-30',
      isOpen ? 'w-64' : 'w-0 lg:w-16',
      'overflow-y-auto scrollbar-hide'
    ]"
  >
    <nav class="p-4">
      <ul class="space-y-2">
        <li v-for="item in menuItems" :key="item.to || item.label">
          <NuxtLink
            v-if="item.to"
            :to="item.to"
            :class="[
              'flex items-center gap-3 px-4 py-3 rounded-lg transition-colors',
              'hover:bg-gray-100',
              isCurrentRoute(item.to) ? 'bg-primary-50 text-primary-600' : 'text-gray-700'
            ]"
          >
            <span class="text-xl">{{ item.icon }}</span>
            <span v-if="isOpen" class="font-medium">{{ item.label }}</span>
            <span
              v-if="item.badge && isOpen"
              class="ml-auto px-2 py-1 text-xs font-semibold bg-primary-100 text-primary-600 rounded-full"
            >
              {{ item.badge }}
            </span>
          </NuxtLink>

          <!-- Divider -->
          <hr v-else-if="item.divider" class="my-2 border-gray-200" />
        </li>
      </ul>
    </nav>
  </aside>

  <!-- Mobile overlay -->
  <div
    v-if="isOpen"
    class="fixed inset-0 bg-black bg-opacity-50 z-20 lg:hidden"
    @click="closeSidebar"
  />
</template>

<script setup lang="ts">
import type { MenuItem } from '~/types/global'

const uiStore = useUIStore()
const route = useRoute()

const isOpen = computed(() => uiStore.isSidebarOpen)

const closeSidebar = () => {
  uiStore.setSidebarOpen(false)
}

const isCurrentRoute = (path: string) => {
  return route.path === path || route.path.startsWith(path + '/')
}

// TODO: Load menu items based on user permissions
const menuItems = computed<MenuItem[]>(() => [
  {
    label: 'Dashboard',
    to: '/dashboard',
    icon: '📊',
  },
  {
    divider: true,
  },
  {
    label: 'Pessoas',
    to: '/people',
    icon: '👥',
  },
  {
    label: 'Famílias',
    to: '/families',
    icon: '🏠',
  },
  {
    label: 'Benefícios',
    to: '/benefits',
    icon: '📋',
  },
  {
    label: 'Atendimentos',
    to: '/visits',
    icon: '📝',
  },
  {
    divider: true,
  },
  {
    label: 'Relatórios',
    to: '/reports',
    icon: '📈',
  },
  {
    label: 'Configurações',
    to: '/settings',
    icon: '⚙️',
  },
])
</script>
