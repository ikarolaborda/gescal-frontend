<template>
  <header class="bg-white border-b border-gray-200 sticky top-0 z-40">
    <div class="flex items-center justify-between h-16 px-4">
      <!-- Left: Sidebar Toggle & Logo -->
      <div class="flex items-center gap-4">
        <button
          class="p-2 rounded-lg hover:bg-gray-100 transition-colors lg:hidden"
          @click="toggleSidebar"
          aria-label="Toggle sidebar"
        >
          <span class="text-xl">☰</span>
        </button>

        <NuxtLink to="/" class="flex items-center gap-2">
          <span class="text-xl font-bold text-primary-600">GESCAL</span>
        </NuxtLink>
      </div>

      <!-- Right: User Menu -->
      <div class="flex items-center gap-4">
        <!-- Language Selector -->
        <select
          v-model="currentLocale"
          class="px-3 py-1.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
          aria-label="Selecionar idioma"
          @change="changeLocale"
        >
          <option value="pt-BR">🇧🇷 PT</option>
          <option value="en">🇺🇸 EN</option>
        </select>

        <!-- Notifications -->
        <button
          class="p-2 rounded-lg hover:bg-gray-100 transition-colors relative"
          aria-label="Notificações"
        >
          <span class="text-xl">🔔</span>
          <span
            v-if="notificationCount > 0"
            class="absolute top-1 right-1 w-4 h-4 bg-red-500 text-white text-xs rounded-full flex items-center justify-center"
          >
            {{ notificationCount }}
          </span>
        </button>

        <!-- User Dropdown -->
        <div v-if="user" class="flex items-center gap-2">
          <div class="hidden sm:block text-right">
            <p class="text-sm font-medium text-gray-900">{{ user.name }}</p>
            <p class="text-xs text-gray-500">{{ roleLabel }}</p>
          </div>
          <button
            class="w-10 h-10 rounded-full bg-primary-600 text-white flex items-center justify-center font-medium hover:bg-primary-700 transition-colors"
            :aria-label="`Menu do usuário ${user.name}`"
          >
            {{ userInitials }}
          </button>
        </div>
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
const uiStore = useUIStore()
const { user } = useAuth()
const { locale, setLocale } = useI18n()

const notificationCount = computed(() => 0) // TODO: Implement notification count

const currentLocale = computed({
  get: () => locale.value,
  set: (value) => value,
})

const toggleSidebar = () => {
  uiStore.toggleSidebar()
}

const changeLocale = () => {
  if (currentLocale.value) {
    setLocale(currentLocale.value)
  }
}

const userInitials = computed(() => {
  if (!user.value?.name) return ''
  const names = user.value.name.split(' ')
  if (names.length >= 2) {
    return `${names[0]?.[0] || ''}${names[names.length - 1]?.[0] || ''}`.toUpperCase()
  }
  return user.value.name.substring(0, 2).toUpperCase()
})

const roleLabel = computed(() => {
  if (!user.value) return ''
  const roleMap: Record<string, string> = {
    super_admin: 'Super Admin',
    admin: 'Administrador',
    coordinator: 'Coordenador',
    social_worker: 'Assistente Social',
    viewer: 'Visualizador',
  }
  return roleMap[user.value.role] || user.value.role
})
</script>
